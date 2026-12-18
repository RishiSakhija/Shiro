export type UserRole = 'customer' | 'admin'

export interface Profile {
  id: string
  role: UserRole
  name: string | null
  phone: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  category_id: string
  name: string
  slug: string
  description: string | null
  base_price: number
  images: string[]
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProductVariant {
  id: string
  product_id: string
  sku: string
  attributes: Record<string, string>
  price_override: number | null
  images: string[]
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Stock {
  id: string
  product_id: string
  variant_id: string | null
  quantity: number
  low_stock_threshold: number
  updated_at: string
}

export interface Address {
  id: string
  user_id: string
  name: string
  phone: string
  line1: string
  line2: string | null
  city: string
  state: string
  pincode: string
  is_default: boolean
  created_at: string
  updated_at: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned'
export type PaymentMethod = 'cod' | 'online'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partial'

export interface Order {
  id: string
  customer_id: string
  status: OrderStatus
  payment_method: PaymentMethod
  payment_status: PaymentStatus
  subtotal: number
  shipping_fee: number
  tax: number
  discount: number
  total: number
  shipping_address: Address
  notes: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  variant_id: string | null
  quantity: number
  unit_price: number
  total_price: number
  created_at: string
}

export interface Payment {
  id: string
  order_id: string
  amount: number
  method: PaymentMethod
  status: PaymentStatus
  transaction_id: string | null
  gateway_response: Record<string, unknown> | null
  paid_at: string | null
  created_at: string
  updated_at: string
}

export interface Shipment {
  id: string
  order_id: string
  status: 'created' | 'picked_up' | 'in_transit' | 'delivered' | 'returned' | 'failed'
  tracking_ref: string | null
  carrier: string | null
  expected_date: string | null
  shipped_at: string | null
  delivered_at: string | null
  created_at: string
  updated_at: string
}

export interface OrderStatusHistory {
  id: string
  order_id: string
  from_status: OrderStatus | null
  to_status: OrderStatus
  changed_by: string
  reason: string | null
  created_at: string
}

export interface AuditLog {
  id: string
  actor: string
  action: string
  entity: string
  entity_id: string
  details: Record<string, unknown>
  created_at: string
}

export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface Approval {
  id: string
  agent: string
  action_type: string
  entity: string
  entity_id: string
  proposal_json: Record<string, unknown>
  status: ApprovalStatus
  decided_by: string | null
  decided_at: string | null
  created_at: string
}