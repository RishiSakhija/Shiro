-- Shiro Database Functions and Triggers
-- Migration: 003_functions_triggers
-- Description: Database functions for stock management, order processing, and audit logging

-- Function to safely reserve stock (atomic check-and-decrement)
CREATE OR REPLACE FUNCTION reserve_stock(
  p_product_id UUID,
  p_variant_id UUID DEFAULT NULL,
  p_quantity INTEGER
) RETURNS BOOLEAN AS $$
DECLARE
  v_available INTEGER;
BEGIN
  IF p_variant_id IS NOT NULL THEN
    -- Check and reserve variant stock
    UPDATE stock
    SET quantity = quantity - p_quantity,
        updated_at = NOW()
    WHERE product_id = p_product_id
      AND variant_id = p_variant_id
      AND quantity >= p_quantity
    RETURNING quantity INTO v_available;
  ELSE
    -- Check and reserve product stock (for products without variants)
    UPDATE stock
    SET quantity = quantity - p_quantity,
        updated_at = NOW()
    WHERE product_id = p_product_id
      AND variant_id IS NULL
      AND quantity >= p_quantity
    RETURNING quantity INTO v_available;
  END IF;

  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to release stock (for cancellations/refunds)
CREATE OR REPLACE FUNCTION release_stock(
  p_product_id UUID,
  p_variant_id UUID DEFAULT NULL,
  p_quantity INTEGER
) RETURNS VOID AS $$
BEGIN
  IF p_variant_id IS NOT NULL THEN
    UPDATE stock
    SET quantity = quantity + p_quantity,
        updated_at = NOW()
    WHERE product_id = p_product_id
      AND variant_id = p_variant_id;
  ELSE
    UPDATE stock
    SET quantity = quantity + p_quantity,
        updated_at = NOW()
    WHERE product_id = p_product_id
      AND variant_id IS NULL;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to create order with stock reservation (single transaction)
CREATE OR REPLACE FUNCTION create_order_with_stock(
  p_customer_id UUID,
  p_items JSONB, -- Array of {product_id, variant_id, quantity, unit_price}
  p_payment_method TEXT,
  p_shipping_address JSONB,
  p_shipping_fee INTEGER DEFAULT 0,
  p_tax INTEGER DEFAULT 0,
  p_discount INTEGER DEFAULT 0,
  p_notes TEXT DEFAULT NULL
) RETURNS UUID AS $$
DECLARE
  v_order_id UUID;
  v_subtotal INTEGER := 0;
  v_total INTEGER := 0;
  v_item JSONB;
  v_product_id UUID;
  v_variant_id UUID;
  v_quantity INTEGER;
  v_unit_price INTEGER;
  v_total_price INTEGER;
  v_stock_reserved BOOLEAN;
BEGIN
  -- Calculate totals
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    v_quantity := (v_item->>'quantity')::INTEGER;
    v_unit_price := (v_item->>'unit_price')::INTEGER;
    v_total_price := v_quantity * v_unit_price;
    v_subtotal := v_subtotal + v_total_price;
  END LOOP;

  v_total := v_subtotal + p_shipping_fee + p_tax - p_discount;

  -- Create order
  INSERT INTO orders (customer_id, payment_method, payment_status, subtotal, shipping_fee, tax, discount, total, shipping_address, notes)
  VALUES (p_customer_id, p_payment_method, CASE WHEN p_payment_method = 'cod' THEN 'pending' ELSE 'pending' END, v_subtotal, p_shipping_fee, p_tax, p_discount, v_total, p_shipping_address, p_notes)
  RETURNING id INTO v_order_id;

  -- Process each item: reserve stock and create order_items
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    v_product_id := (v_item->>'product_id')::UUID;
    v_variant_id := CASE WHEN v_item->>'variant_id' IS NOT NULL THEN (v_item->>'variant_id')::UUID ELSE NULL END;
    v_quantity := (v_item->>'quantity')::INTEGER;
    v_unit_price := (v_item->>'unit_price')::INTEGER;
    v_total_price := v_quantity * v_unit_price;

    -- Reserve stock
    v_stock_reserved := reserve_stock(v_product_id, v_variant_id, v_quantity);
    IF NOT v_stock_reserved THEN
      RAISE EXCEPTION 'Insufficient stock for product %', v_product_id;
    END IF;

    -- Create order item
    INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, total_price)
    VALUES (v_order_id, v_product_id, v_variant_id, v_quantity, v_unit_price, v_total_price);
  END LOOP;

  -- Create initial status history
  INSERT INTO order_status_history (order_id, from_status, to_status, changed_by, reason)
  VALUES (v_order_id, NULL, 'pending', p_customer_id, 'Order placed');

  -- Create audit log
  INSERT INTO audit_log (actor, action, entity, entity_id, details)
  VALUES (p_customer_id, 'create', 'order', v_order_id, jsonb_build_object(
    'payment_method', p_payment_method,
    'total', v_total,
    'items_count', jsonb_array_length(p_items)
  ));

  RETURN v_order_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update order status with history and audit log
CREATE OR REPLACE FUNCTION update_order_status(
  p_order_id UUID,
  p_new_status TEXT,
  p_changed_by UUID,
  p_reason TEXT DEFAULT NULL
) RETURNS VOID AS $$
DECLARE
  v_old_status TEXT;
BEGIN
  -- Get current status
  SELECT status INTO v_old_status FROM orders WHERE id = p_order_id;

  IF v_old_status IS NULL THEN
    RAISE EXCEPTION 'Order not found';
  END IF;

  IF v_old_status = p_new_status THEN
    RETURN; -- No change
  END IF;

  -- Update order status
  UPDATE orders
  SET status = p_new_status,
      updated_at = NOW()
  WHERE id = p_order_id;

  -- Insert status history
  INSERT INTO order_status_history (order_id, from_status, to_status, changed_by, reason)
  VALUES (p_order_id, v_old_status, p_new_status, p_changed_by, p_reason);

  -- Insert audit log
  INSERT INTO audit_log (actor, action, entity, entity_id, details)
  VALUES (p_changed_by, 'update_status', 'order', p_order_id, jsonb_build_object(
    'from_status', v_old_status,
    'to_status', p_new_status,
    'reason', p_reason
  ));
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger function for audit logging on table changes
CREATE OR REPLACE FUNCTION audit_trigger_function() RETURNS TRIGGER AS $$
DECLARE
  v_action TEXT;
  v_details JSONB;
BEGIN
  IF TG_OP = 'INSERT' THEN
    v_action := 'insert';
    v_details := to_jsonb(NEW);
  ELSIF TG_OP = 'UPDATE' THEN
    v_action := 'update';
    v_details := jsonb_build_object('old', to_jsonb(OLD), 'new', to_jsonb(NEW));
  ELSIF TG_OP = 'DELETE' THEN
    v_action := 'delete';
    v_details := to_jsonb(OLD);
  END IF;

  INSERT INTO audit_log (actor, action, entity, entity_id, details)
  VALUES (
    COALESCE(current_setting('request.jwt.claims', true)::jsonb->>'sub', 'system')::UUID,
    v_action,
    TG_TABLE_NAME,
    COALESCE(NEW.id, OLD.id),
    v_details
  );

  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach audit triggers to key tables
DROP TRIGGER IF EXISTS audit_products ON products;
CREATE TRIGGER audit_products
  AFTER INSERT OR UPDATE OR DELETE ON products
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

DROP TRIGGER IF EXISTS audit_stock ON stock;
CREATE TRIGGER audit_stock
  AFTER INSERT OR UPDATE OR DELETE ON stock
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

DROP TRIGGER IF EXISTS audit_orders ON orders;
CREATE TRIGGER audit_orders
  AFTER INSERT OR UPDATE OR DELETE ON orders
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

DROP TRIGGER IF EXISTS audit_approvals ON approvals;
CREATE TRIGGER audit_approvals
  AFTER INSERT OR UPDATE OR DELETE ON approvals
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

-- Function to get low stock items
CREATE OR REPLACE FUNCTION get_low_stock() RETURNS TABLE (
  product_id UUID,
  product_name TEXT,
  variant_id UUID,
  variant_sku TEXT,
  current_quantity INTEGER,
  threshold INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT s.product_id, p.name, s.variant_id, pv.sku, s.quantity, s.low_stock_threshold
  FROM stock s
  JOIN products p ON p.id = s.product_id
  LEFT JOIN product_variants pv ON pv.id = s.variant_id
  WHERE s.quantity <= s.low_stock_threshold
  ORDER BY s.quantity ASC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user can access order
CREATE OR REPLACE FUNCTION can_access_order(p_order_id UUID, p_user_id UUID) RETURNS BOOLEAN AS $$
DECLARE
  v_customer_id UUID;
  v_is_admin BOOLEAN;
BEGIN
  SELECT customer_id INTO v_customer_id FROM orders WHERE id = p_order_id;
  IF v_customer_id IS NULL THEN
    RETURN FALSE;
  END IF;

  SELECT is_admin() INTO v_is_admin;
  RETURN v_customer_id = p_user_id OR v_is_admin;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;