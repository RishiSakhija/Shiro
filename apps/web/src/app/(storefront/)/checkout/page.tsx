'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types/database'

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`

const initialFormData = {
  // Shipping Address
  name: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
  // Billing (same as shipping by default)
  billingSame: true,
  billingName: '',
  billingPhone: '',
  billingLine1: '',
  billingLine2: '',
  billingCity: '',
  billingState: '',
  billingPincode: '',
  // Payment
  paymentMethod: 'cod' as 'cod' | 'online',
  // Contact
  email: '',
}

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
]

export default function CheckoutPage() {
  const router = useRouter()
  const { state, subtotal, clearCart } = useCart()
  const { items } = state

  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [step, setStep] = useState(1) // 1: Address, 2: Payment, 3: Review
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-shiro-offwhite-50 px-4">
        <div className="text-center max-w-md">
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  const shippingFee = subtotal > 1999 ? 0 : 99
  const tax = Math.round(subtotal * 0.18)
  const total = subtotal + shippingFee + tax

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {}
    
    if (currentStep >= 1) {
      if (!formData.name.trim()) newErrors.name = 'Full name is required'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
      else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Enter a valid 10-digit Indian mobile number'
      if (!formData.line1.trim()) newErrors.line1 = 'Address line 1 is required'
      if (!formData.city.trim()) newErrors.city = 'City is required'
      if (!formData.state.trim()) newErrors.state = 'State is required'
      if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required'
      else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Enter a valid 6-digit pincode'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateStep(step)) return
    if (step < 3) {
      setStep(step + 1)
      return
    }

    setSubmitting(true)
    
    // Simulate order creation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Generate mock order ID
    const orderId = `SH-${Date.now().toString().slice(-6)}`
    
    clearCart()
    router.push(`/order/${orderId}`)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-display font-semibold text-shiro-offwhite-900 mb-4">Shipping Address</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => handleInputChange('name', e.target.value)}
                  className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="John Doe"
                  required
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => handleInputChange('phone', e.target.value)}
                  className={`input-field ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="9876543210"
                  maxLength={10}
                  required
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Address Line 1 *</label>
                <input
                  type="text"
                  value={formData.line1}
                  onChange={e => handleInputChange('line1', e.target.value)}
                  className={`input-field ${errors.line1 ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="House/Flat No., Building, Street"
                  required
                />
                {errors.line1 && <p className="mt-1 text-sm text-red-600">{errors.line1}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Address Line 2</label>
                <input
                  type="text"
                  value={formData.line2}
                  onChange={e => handleInputChange('line2', e.target.value)}
                  className="input-field"
                  placeholder="Landmark, Area, Colony (Optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={e => handleInputChange('city', e.target.value)}
                  className={`input-field ${errors.city ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="Mumbai"
                  required
                />
                {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">State *</label>
                <select
                  value={formData.state}
                  onChange={e => handleInputChange('state', e.target.value)}
                  className={`input-field ${errors.state ? 'border-red-500 focus:ring-red-500' : ''}`}
                  required
                >
                  <option value="">Select State</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Pincode *</label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={e => handleInputChange('pincode', e.target.value)}
                  className={`input-field ${errors.pincode ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="400001"
                  maxLength={6}
                  required
                />
                {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-shiro-offwhite-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                  className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="john@example.com"
                  required
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => validateStep(1) && setStep(2)}
                className="btn-primary"
                disabled={submitting}
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-display font-semibold text-shiro-offwhite-900 mb-4">Payment Method</h3>

            <div className="space-y-3">
              {['cod', 'online'].map(method => (
                <label
                  key={method}
                  className={`flex items-center gap-4 p-4 border-2 friendly-radius-lg cursor-pointer transition-all ${
                    formData.paymentMethod === method
                      ? 'border-shiro-violet-600 bg-shiro-violet-50'
                      : 'border-shiro-offwhite-200 hover:border-shiro-violet-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={e => handleInputChange('paymentMethod', e.target.value)}
                    className="w-5 h-5 text-shiro-violet-600 focus:ring-shiro-violet-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-shiro-offwhite-900 text-lg">
                        {method === 'cod' ? 'Cash on Delivery (COD)' : 'Online Payment'}
                      </span>
                      {method === 'cod' && (
                        <span className="px-2 py-0.5 text-xs friendly-radius bg-shiro-violet-100 text-shiro-violet-700">
                          Pay on delivery
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-shiro-offwhite-500 mt-1">
                      {method === 'cod'
                        ? 'Pay with cash when your order arrives. Available for orders up to ₹50,000.'
                        : 'Pay securely via UPI, Card, Net Banking, or Wallets. Instant confirmation.'}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-primary"
                disabled={submitting}
              >
                Continue to Review
              </button>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-display font-semibold text-shiro-offwhite-900 mb-4">Review Your Order</h3>

            {/* Address Review */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-4">
              <h4 className="font-medium text-shiro-offwhite-900 mb-3">Shipping Address</h4>
              <address className="text-shiro-offwhite-700 not-italic space-y-1">
                <p className="font-medium">{formData.name}</p>
                <p>{formData.phone}</p>
                <p>{formData.line1}</p>
                {formData.line2 && <p>{formData.line2}</p>}
                <p>{formData.city}, {formData.state} - {formData.pincode}</p>
                <p>{formData.email}</p>
              </address>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-3 text-sm text-shiro-violet-600 hover:text-shiro-violet-700 font-medium"
              >
                Edit Address
              </button>
            </div>

            {/* Items Review */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-4">
              <h4 className="font-medium text-shiro-offwhite-900 mb-3">Order Items</h4>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map(item => {
                  const price = item.variant?.price_override ?? item.product.base_price
                  return (
                    <div key={`${item.productId}-${item.variantId || 'main'}`} className="flex items-center gap-3 py-2 border-b border-shiro-offwhite-100 last:border-0">
                      <div className="relative w-12 h-12 flexible-none friendly-radius overflow-hidden bg-shiro-offwhite-100">
                        <img src={item.product.images[0] || 'https://via.placeholder.com/48'} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-shiro-offwhite-900 truncate">{item.product.name}</p>
                        {item.variant && (
                          <p className="text-xs text-shiro-offwhite-500">
                            {Object.values(item.variant.attributes).join(', ')}
                          </p>
                        )}
                        <p className="text-sm text-shiro-offwhite-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-shiro-violet-600">
                        {formatPrice(price * item.quantity)}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Payment Method Review */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-4">
              <h4 className="font-medium text-shiro-offwhite-900 mb-2">Payment Method</h4>
              <p className="text-shiro-offwhite-700">
                {formData.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Online Payment'}
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-2 text-sm text-shiro-violet-600 hover:text-shiro-violet-700 font-medium"
              >
                Change Payment Method
              </button>
            </div>

            {/* Place Order */}
            <div className="bg-shiro-violet-50 friendly-radius-lg p-6 border border-shiro-violet-100">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-shiro-violet-700">Order Total</p>
                  <p className="text-2xl font-display font-bold text-shiro-violet-900">{formatPrice(total)}</p>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary px-8 py-3 text-lg"
                >
                  {submitting ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <form onSubmit={handleSubmit} className="min-h-screen bg-shiro-offwhite-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8 hidden md:flex items-center justify-center gap-4">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 friendly-radius-full flex items-center justify-center text-sm font-bold ${
                s < step ? 'bg-shiro-violet-600 text-white' :
                s === step ? 'bg-shiro-violet-600 text-white' :
                'bg-shiro-offwhite-200 text-shiro-offwhite-500'
              }`}>
                {s < step ? (
                  <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                ) : s)}
              </div>
              {s < 3 && <div className={`w-16 h-0.5 ${s < step ? 'bg-shiro-violet-600' : 'bg-shiro-offwhite-200'}`} />}
            </div>
            <div key="labels" className="flex gap-20 md:gap-32 ml-5">
              <span className={`text-sm font-medium ${step >= 1 ? 'text-shiro-violet-600' : 'text-shiro-offwhite-500'}`}>Address</span>
              <span className={`text-sm font-medium ${step >= 2 ? 'text-shiro-violet-600' : 'text-shiro-offwhite-500'}`}>Payment</span>
              <span className={`text-sm font-medium ${step >= 3 ? 'text-shiro-violet-600' : 'text-shiro-offwhite-500'}`}>Review</span>
            </div>
          ))}
        </div>

        {/* Mobile Steps */}
        <div className="md:hidden mb-6 flex items-center justify-between">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 friendly-radius-full flex items-center justify-center text-sm font-bold ${
                s <= step ? 'bg-shiro-violet-600 text-white' : 'bg-shiro-offwhite-200 text-shiro-offwhite-500'
              }`}>{s}</div>
              <span className={`text-xs font-medium ${s <= step ? 'text-shiro-violet-600' : 'text-shiro-offwhite-500'}`}>
                {['Address', 'Payment', 'Review'][s - 1]}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {renderStep()}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6 sticky top-24">
              <h3 className="text-lg font-display font-semibold text-shiro-offwhite-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                {items.map(item => {
                  const price = item.variant?.price_override ?? item.product.base_price
                  return (
                    <div key={`${item.productId}-${item.variantId || 'main'}`} className="flex items-center gap-3 py-2 border-b border-shiro-offwhite-100 last:border-0">
                      <div className="relative w-12 h-12 flexible-none friendly-radius overflow-hidden bg-shiro-offwhite-100">
                        <img src={item.product.images[0] || 'https://via.placeholder.com/48'} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-shiro-offwhite-900 truncate">{item.product.name}</p>
                        <p className="text-xs text-shiro-offwhite-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-shiro-violet-600">{formatPrice(price * item.quantity)}</p>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-3 border-t border-shiro-offwhite-200 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Subtotal</span>
                  <span className="font-medium text-shiro-offwhite-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Shipping</span>
                  <span className="font-medium text-shiro-offwhite-900">
                    {shippingFee === 0 ? <span className="text-green-600">Free</span> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-shiro-offwhite-600">Tax (18% GST)</span>
                  <span className="font-medium text-shiro-offwhite-900">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t border-shiro-offwhite-200 pt-3">
                  <span className="text-shiro-offwhite-900">Total</span>
                  <span className="text-shiro-violet-600">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-shiro-violet-50 friendly-radius border border-shiro-violet-100">
                <p className="text-sm text-shiro-violet-700 mb-2">
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  Your payment is secured with 256-bit SSL encryption
                </p>
                <p className="text-sm text-shiro-violet-700">
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  7-day easy returns policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}