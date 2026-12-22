'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface Order {
  id: string
  orderNumber: string
  status: string
  paymentMethod: string
  paymentStatus: string
  total: number
  items: Array<{
    name: string
    quantity: number
    price: number
    image: string
  }>
  shippingAddress: {
    name: string
    phone: string
    line1: string
    line2?: string
    city: string
    state: string
    pincode: string
  }
  createdAt: string
  estimatedDelivery?: string
}

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`
const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

// Mock order data - in production this would come from an API
const mockOrders: Record<string, Order> = {
  'SH-123456': {
    id: 'SH-123456',
    orderNumber: 'SH-123456',
    status: 'confirmed',
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    total: 3499,
    items: [
      { name: 'Magnetic Tiles 100pcs', quantity: 1, price: 2299, image: 'https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400' },
      { name: 'Wooden Block Set', quantity: 1, price: 1499, image: 'https://images.unsplash.com/photo-1612034721990-c3f6e2f1c1e7?w=400' },
    ],
    shippingAddress: {
      name: 'John Doe',
      phone: '9876543210',
      line1: '123 Main Street, Apt 4B',
      line2: 'Near City Mall',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    createdAt: '2026-12-20T10:30:00Z',
    estimatedDelivery: '2026-12-25'
  },
  'SH-789012': {
    id: 'SH-789012',
    orderNumber: 'SH-789012',
    status: 'shipped',
    paymentMethod: 'online',
    paymentStatus: 'paid',
    total: 1899,
    items: [
      { name: 'STEM Robotics Kit', quantity: 1, price: 4999, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400' },
    ],
    shippingAddress: {
      name: 'Jane Smith',
      phone: '9876543211',
      line1: '456 Park Avenue',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001'
    },
    createdAt: '2026-12-18T14:15:00Z',
    estimatedDelivery: '2026-12-22'
  }
}

export default function OrderConfirmationPage() {
  const params = useParams()
  const orderId = params.id as string
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    // Simulate API call
    const fetchOrder = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (mockOrders[orderId]) {
        setOrder(mockOrders[orderId])
      } else {
        setNotFound(true)
      }
      setLoading(false)
    }
    fetchOrder()
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-shiro-offwhite-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-shiro-violet-200 border-t-shiro-violet-600 friendly-radius-full animate-spin mx-auto mb-4" />
          <p className="text-shiro-offwhite-600">Loading order details...</p>
        </div>
      </div>
    )
  }

  if (notFound || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-shiro-offwhite-50 px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 friendly-radius bg-red-100 flex items-center justify-center">
            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-display font-bold text-shiro-offwhite-900 mb-3">Order Not Found</h1>
          <p className="text-shiro-offwhite-600 mb-6">We couldn't find an order with that ID. Please check your confirmation email.</p>
          <Link href="/" className="btn-primary">Go Home</Link>
        </div>
      </div>
    )
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending': return { label: 'Order Pending', color: 'bg-yellow-100 text-yellow-800', icon: 'clock' }
      case 'confirmed': return { label: 'Order Confirmed', color: 'bg-purple-100 text-purple-800', icon: 'check' }
      case 'processing': return { label: 'Processing', color: 'bg-blue-100 text-blue-800', icon: 'cog' }
      case 'shipped': return { label: 'Shipped', color: 'bg-blue-100 text-blue-800', icon: 'truck' }
      case 'delivered': return { label: 'Delivered', color: 'bg-green-100 text-green-800', icon: 'check-circle' }
      case 'cancelled': return { label: 'Cancelled', color: 'bg-red-100 text-red-800', icon: 'x-circle' }
      case 'returned': return { label: 'Returned', color: 'bg-orange-100 text-orange-800', icon: 'rotate-ccw' }
      default: return { label: status, color: 'bg-gray-100 text-gray-800', icon: 'help' }
    }
  }

  const statusConfig = getStatusConfig(order.status)

  return (
    <div className="min-h-screen bg-shiro-offwhite-50 py-8 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8 lg:mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 friendly-radius-full bg-green-100 mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-shiro-offwhite-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-lg text-shiro-offwhite-600">
            Thank you for shopping with Shiro Toys. Your order has been placed successfully.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Status */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-display font-semibold text-shiro-offwhite-900">Order {order.orderNumber}</h2>
                  <p className="text-shiro-offwhite-500 mt-1">Placed on {formatDate(order.createdAt)}</p>
                </div>
                <span className={`inline-flex items-center px-4 py-2 friendly-radius-full text-sm font-medium ${statusConfig.color}`}>
                  {statusConfig.label}
                </span>
              </div>

              {/* Timeline */}
              <div className="border-t border-shiro-offwhite-200 pt-6">
                <h3 className="font-medium text-shiro-offwhite-900 mb-4">Order Timeline</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Order Placed', time: order.createdAt, completed: true, current: order.status === 'pending' },
                    { label: 'Order Confirmed', time: new Date(new Date(order.createdAt).getTime() + 30 * 60000).toISOString(), completed: ['confirmed', 'processing', 'shipped', 'delivered'].includes(order.status), current: order.status === 'confirmed' },
                    { label: 'Processing', time: new Date(new Date(order.createdAt).getTime() + 2 * 3600000).toISOString(), completed: ['processing', 'shipped', 'delivered'].includes(order.status), current: order.status === 'processing' },
                    { label: 'Shipped', time: new Date(new Date(order.createdAt).getTime() + 24 * 3600000).toISOString(), completed: ['shipped', 'delivered'].includes(order.status), current: order.status === 'shipped' },
                    { label: 'Delivered', time: order.estimatedDelivery ? new Date(order.estimatedDelivery).toISOString() : new Date(new Date(order.createdAt).getTime() + 5 * 24 * 3600000).toISOString(), completed: order.status === 'delivered', current: order.status === 'delivered' },
                  ].map((step, index) => (
                    <div key={step.label} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 friendly-radius-full flex items-center justify-center ${step.completed ? 'bg-shiro-violet-600 text-white' : step.current ? 'bg-shiro-violet-100 text-shiro-violet-600' : 'bg-shiro-offwhite-200 text-shiro-offwhite-400'}`}>
                          {step.completed ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          ) : (
                            <span className="text-sm font-bold">{index + 1}</span>
                          )}
                        </div>
                        {index < 4 && <div className="w-0.5 h-16 bg-shiro-offwhite-200" />}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={`font-medium ${step.completed || step.current ? 'text-shiro-offwhite-900' : 'text-shiro-offwhite-500'}`}>{step.label}</p>
                        <p className="text-sm text-shiro-offwhite-500">{formatDate(step.time)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6">
              <h2 className="text-xl font-display font-semibold text-shiro-offwhite-900 mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-4 border-b border-shiro-offwhite-100 last:border-0">
                    <div className="relative w-16 h-16 flexible-none friendly-radius overflow-hidden bg-shiro-offwhite-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-shiro-offwhite-900">{item.name}</p>
                      <p className="text-sm text-shiro-offwhite-500">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                    </div>
                    <p className="font-semibold text-shiro-violet-600">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6">
              <h2 className="text-xl font-display font-semibold text-shiro-offwhite-900 mb-4">Shipping Address</h2>
              <address className="text-shiro-offwhite-700 not-italic space-y-1">
                <p className="font-medium">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.phone}</p>
                <p>{order.shippingAddress.line1}</p>
                {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
              </address>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6 sticky top-24">
              <h2 className="text-xl font-display font-semibold text-shiro-offwhite-900 mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 py-2 border-b border-shiro-offwhite-100 last:border-0">
                    <div className="relative w-12 h-12 flexible-none friendly-radius overflow-hidden bg-shiro-offwhite-100">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-shiro-offwhite-900 truncate">{item.name}</p>
                      <p className="text-xs text-shiro-offwhite-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-shiro-violet-600">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-shiro-offwhite-200 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Subtotal</span>
                  <span className="font-medium text-shiro-offwhite-900">{formatPrice(order.items.reduce((sum, item) => sum + item.price * item.quantity, 0))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Shipping</span>
                  <span className="font-medium text-shiro-offwhite-900">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Tax (18% GST)</span>
                  <span className="font-medium text-shiro-offwhite-900">
                    {formatPrice(Math.round(order.items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.18))}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t border-shiro-offwhite-200 pt-3">
                  <span className="text-shiro-offwhite-900">Total Paid</span>
                  <span className="text-shiro-violet-600">{formatPrice(order.total)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-shiro-violet-50 friendly-radius border border-shiro-violet-100">
                <p className="text-sm text-shiro-violet-700 mb-1">
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <strong>Payment:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online (Paid)'}
                </p>
                <p className="text-sm text-shiro-violet-700">
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <strong>Estimated Delivery:</strong> {order.estimatedDelivery ? formatDate(order.estimatedDelivery) : '5-7 business days'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/order/{order.id}/track" className="btn-outline px-8 py-3">Track Order</Link>
          <Link href="/shop" className="btn-primary px-8 py-3">Continue Shopping</Link>
        </div>

        {/* Support */}
        <div className="mt-12 text-center">
          <p className="text-shiro-offwhite-600 mb-2">Need help with your order?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:support@shiro.toys" className="btn-secondary">Email Support</a>
            <a href="tel:+918000000000" className="btn-secondary">Call: 1800-XXX-XXXX</a>
            <a href="https://wa.me/918000000000" className="btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}