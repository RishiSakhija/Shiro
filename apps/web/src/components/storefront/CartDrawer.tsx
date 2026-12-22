'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types/database'

export function CartDrawer() {
  const { state, removeItem, updateQuantity, closeCart, subtotal, clearCart } = useCart()
  const { items, isOpen } = state

  if (!isOpen) return null

  const shippingFee = subtotal > 1999 ? 0 : 99
  const tax = Math.round(subtotal * 0.18)
  const total = subtotal + shippingFee + tax

  const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 h-full w-full lg:w-96 bg-white z-50 shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping cart"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-shiro-offwhite-200">
            <h2 className="text-lg font-display font-semibold text-shiro-offwhite-900">Shopping Cart</h2>
            <button
              onClick={closeCart}
              className="p-2 text-shiro-offwhite-500 hover:text-shiro-offwhite-700 rounded-lg hover:bg-shiro-offwhite-100 transition-colors"
              aria-label="Close cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <svg className="w-16 h-16 text-shiro-offwhite-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p className="text-shiro-offwhite-600 mb-2">Your cart is empty</p>
                <p className="text-sm text-shiro-offwhite-500">Add some toys to get started!</p>
                <Link href="/shop" className="btn-primary mt-4">Continue Shopping</Link>
              </div>
            ) : (
              items.map(item => {
                const price = item.variant?.price_override ?? item.product.base_price
                const itemTotal = price * item.quantity
                return (
                  <div key={`${item.productId}-${item.variantId || 'main'}`} className="flex gap-3 p-3 bg-shiro-offwhite-50 friendly-radius-sm">
                    <div className="relative w-20 h-20 flexible-none friendly-radius overflow-hidden bg-white">
                      <Image
                        src={item.product.images[0] || 'https://via.placeholder.com/80'}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-shiro-offwhite-900 truncate">{item.product.name}</p>
                      {item.variant && (
                        <p className="text-xs text-shiro-offwhite-500 mt-0.5">
                          {Object.entries(item.variant.attributes).map(([k, v]) => `${k}: ${v}`).join(', ')}
                        </p>
                      )}
                      <p className="text-sm font-semibold text-shiro-violet-600 mt-1">{formatPrice(price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="w-8 h-8 friendly-radius border border-shiro-offwhite-300 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-200 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4"/></svg>
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="w-8 h-8 friendly-radius border border-shiro-offwhite-300 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-200 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <p className="font-semibold text-shiro-offwhite-900">{formatPrice(itemTotal)}</p>
                      <button
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="text-xs text-red-600 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Summary */}
          {items.length > 0 && (
            <div className="border-t border-shiro-offwhite-200 p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-shiro-offwhite-600">Subtotal</span>
                <span className="font-medium text-shiro-offwhite-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-shiro-offwhite-600">Shipping</span>
                <span className="font-medium text-shiro-offwhite-900">
                  {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="text-xs text-shiro-violet-600 bg-shiro-violet-50 px-3 py-1.5 friendly-radius-sm">
                  Add {formatPrice(1999 - subtotal)} more for free shipping!
                </p>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-shiro-offwhite-600">Est. Tax (18%)</span>
                <span className="font-medium text-shiro-offwhite-900">{formatPrice(tax)}</span>
              </div>
              <div className="border-t border-shiro-offwhite-200 pt-3 flex justify-between text-lg">
                <span className="font-semibold text-shiro-offwhite-900">Total</span>
                <span className="font-display font-bold text-shiro-violet-600">{formatPrice(total)}</span>
              </div>

              <Link
                href="/checkout"
                className="btn-primary w-full text-center py-3"
                onClick={closeCart}
              >
                Proceed to Checkout
              </Link>
              <button
                onClick={clearCart}
                className="w-full text-center text-sm text-shiro-offwhite-500 hover:text-shiro-offwhite-700"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}