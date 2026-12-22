'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types/database'

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`

export default function CartPage() {
  const { state, removeItem, updateQuantity, clearCart, subtotal } = useCart()
  const { items } = state

  const shippingFee = subtotal > 1999 ? 0 : 99
  const tax = Math.round(subtotal * 0.18)
  const total = subtotal + shippingFee + tax

  return (
    <div className="min-h-screen bg-shiro-offwhite-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-shiro-offwhite-900 mb-2">Shopping Cart</h1>
          <p className="text-shiro-offwhite-600">Review your items before checkout</p>
        </div>

        {items.length === 0 ? (
          {/* Empty Cart */}
          <div className="text-center py-16 lg:py-24">
            <svg className="w-24 h-24 mx-auto text-shiro-offwhite-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="text-2xl font-display font-semibold text-shiro-offwhite-900 mb-3">Your cart is empty</h2>
            <p className="text-shiro-offwhite-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any toys yet. Start shopping to fill your cart!
            </p>
            <Link href="/shop" className="btn-primary inline-flex">Continue Shopping</Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="bg-white friendly-radius border border-shiro-offwhite-200 overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-shiro-offwhite-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-shiro-offwhite-500 uppercase tracking-wider">Product</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-shiro-offwhite-500 uppercase tracking-wider">Price</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-shiro-offwhite-500 uppercase tracking-wider">Quantity</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-shiro-offwhite-500 uppercase tracking-wider">Total</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-shiro-offwhite-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-shiro-offwhite-200">
                    {items.map(item => {
                      const price = item.variant?.price_override ?? item.product.base_price
                      const itemTotal = price * item.quantity
                      return (
                        <tr key={`${item.productId}-${item.variantId || 'main'}`} className="hover:bg-shiro-offwhite-50">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-4">
                              <div className="relative w-16 h-16 flexible-none friendly-radius overflow-hidden bg-shiro-offwhite-100">
                                <Image
                                  src={item.product.images[0] || 'https://via.placeholder.com/64'}
                                  alt={item.product.name}
                                  fill
                                  className="object-cover"
                                  sizes="64px"
                                />
                              </div>
                              <div>
                                <Link href={`/product/${item.product.slug}`} className="font-medium text-shiro-offwhite-900 hover:text-shiro-violet-600">
                                  {item.product.name}
                                </Link>
                                {item.variant && (
                                  <p className="text-sm text-shiro-offwhite-500 mt-0.5">
                                    {Object.entries(item.variant.attributes).map(([k, v]) => `${k}: ${v}`).join(', ')}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-shiro-offwhite-900 font-medium">
                            {formatPrice(price)}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                                className="w-9 h-9 friendly-radius border border-shiro-offwhite-300 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-100 transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4"/></svg>
                              </button>
                              <span className="w-10 text-center font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                                className="w-9 h-9 friendly-radius border border-shiro-offwhite-300 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-100 transition-colors"
                                aria-label="Increase quantity"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-shiro-offwhite-900 font-semibold">
                            {formatPrice(itemTotal)}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              onClick={() => removeItem(item.productId, item.variantId)}
                              className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center gap-1 justify-end"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                              Remove
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Cart Actions */}
              <div className="p-4 border-t border-shiro-offwhite-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Link href="/shop" className="btn-secondary">Continue Shopping</Link>
                <button onClick={clearCart} className="text-red-600 hover:text-red-700 font-medium text-sm">Clear Cart</button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="bg-white friendly-radius border border-shiro-offwhite-200 p-6 sticky top-24">
                <h2 className="text-lg font-display font-semibold text-shiro-offwhite-900 mb-6">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-shiro-offwhite-600">Subtotal</span>
                    <span className="font-medium text-shiro-offwhite-900">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-shiro-offwhite-600">Shipping</span>
                    <span className="font-medium text-shiro-offwhite-900">
                      {shippingFee === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        formatPrice(shippingFee)
                      )}
                    </span>
                  </div>
                  {shippingFee > 0 && (
                    <p className="text-xs text-shiro-violet-600 bg-shiro-violet-50 px-3 py-2 friendly-radius-sm">
                      Add {formatPrice(1999 - subtotal)} more for free shipping!
                    </p>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-shiro-offwhite-600">Est. Tax (18% GST)</span>
                    <span className="font-medium text-shiro-offwhite-900">{formatPrice(tax)}</span>
                  </div>
                  <div className="border-t border-shiro-offwhite-200 pt-3 flex justify-between text-lg">
                    <span className="font-semibold text-shiro-offwhite-900">Total</span>
                    <span className="font-display font-bold text-shiro-violet-600">{formatPrice(total)}</span>
                  </div>
                </div>

                <Link href="/checkout" className="btn-primary w-full py-4 text-center text-lg">
                  Proceed to Checkout
                </Link>

                <p className="text-center text-xs text-shiro-offwhite-500 mt-4">
                  Secure checkout • COD available • 7-day returns
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}