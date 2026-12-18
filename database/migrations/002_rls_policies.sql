-- Shiro Database RLS Policies
-- Migration: 002_rls_policies
-- Description: Row Level Security policies for all tables

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE approvals ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin() RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid()
    AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON profiles
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can update all profiles" ON profiles
  FOR UPDATE USING (is_admin());

-- Categories policies (public read, admin write)
CREATE POLICY "Anyone can view active categories" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (is_admin());

-- Products policies (public read active, admin write)
CREATE POLICY "Anyone can view active products" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage products" ON products
  FOR ALL USING (is_admin());

-- Product variants policies (public read active, admin write)
CREATE POLICY "Anyone can view active variants" ON product_variants
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage variants" ON product_variants
  FOR ALL USING (is_admin());

-- Stock policies (admin only read/write)
CREATE POLICY "Admins can view stock" ON stock
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can manage stock" ON stock
  FOR ALL USING (is_admin());

-- Addresses policies (users own, admin all)
CREATE POLICY "Users can view own addresses" ON addresses
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own addresses" ON addresses
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all addresses" ON addresses
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can manage all addresses" ON addresses
  FOR ALL USING (is_admin());

-- Orders policies (customer own, admin all)
CREATE POLICY "Customers can view own orders" ON orders
  FOR SELECT USING (auth.uid() = customer_id);

CREATE POLICY "Admins can view all orders" ON orders
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can manage orders" ON orders
  FOR ALL USING (is_admin());

-- Order items policies (customer own via order, admin all)
CREATE POLICY "Customers can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.customer_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage order items" ON order_items
  FOR ALL USING (is_admin());

-- Payments policies (customer own via order, admin all)
CREATE POLICY "Customers can view own payments" ON payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = payments.order_id
      AND orders.customer_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage payments" ON payments
  FOR ALL USING (is_admin());

-- Shipments policies (customer own via order, admin all)
CREATE POLICY "Customers can view own shipments" ON shipments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = shipments.order_id
      AND orders.customer_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage shipments" ON shipments
  FOR ALL USING (is_admin());

-- Order status history policies (customer own via order, admin all)
CREATE POLICY "Customers can view own order history" ON order_status_history
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_status_history.order_id
      AND orders.customer_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage order history" ON order_status_history
  FOR ALL USING (is_admin());

-- Audit log policies (admin only)
CREATE POLICY "Admins can view audit log" ON audit_log
  FOR SELECT USING (is_admin());

CREATE POLICY "System can insert audit log" ON audit_log
  FOR INSERT WITH CHECK (true);

-- Approvals policies (admin only)
CREATE POLICY "Admins can view approvals" ON approvals
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can manage approvals" ON approvals
  FOR ALL USING (is_admin());

-- Grant necessary permissions to authenticated role
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT ON categories, products, product_variants TO authenticated;
GRANT ALL ON profiles, addresses, orders, order_items, payments, shipments, order_status_history TO authenticated;
GRANT ALL ON stock, audit_log, approvals TO authenticated;
GRANT ALL ON categories, products, product_variants TO service_role;