'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import type { Product, ProductVariant } from '@/types/database'

interface ProductDetailProps {
  product: Product
  variants: ProductVariant[]
  stock: { quantity: number; low_stock_threshold: number }
  category?: { name: string; slug: string }
}

export function ProductDetail({ product, variants, stock, category }: ProductDetailProps) {
  const { addItem, openCart } = useCart()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)
  const [quantity, setQuantity] = useState(1)

  const currentVariant = selectedVariant || variants[0]
  const currentPrice = currentVariant?.price_override ?? product.base_price
  const currentStock = stock.quantity
  const isLowStock = currentStock <= stock.low_stock_threshold && currentStock > 0
  const isOutOfStock = currentStock <= 0

  const handleAddToCart = () => {
    if (isOutOfStock) return
    addItem(product, selectedVariant || undefined, quantity)
    openCart()
  }

  const handleBuyNow = () => {
    if (isOutOfStock) return
    addItem(product, selectedVariant || undefined, quantity)
    window.location.href = '/checkout'
  }

  const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`

  return (
    <div className="min-h-screen bg-shiro-offwhite-50">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-shiro-offwhite-200 py-4" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center gap-2 text-sm">
            <li><Link href="/" className="text-shiro-offwhite-500 hover:text-shiro-violet-600">Home</Link></li>
            <li className="text-shiro-offwhite-300">/</li>
            <li><Link href="/shop" className="text-shiro-offwhite-500 hover:text-shiro-violet-600">Shop</Link></li>
            <li className="text-shiro-offwhite-300">/</li>
            {category && (
              <>
                <li><Link href={`/category/${category.slug}`} className="text-shiro-offwhite-500 hover:text-shiro-violet-600">{category.name}</Link></li>
                <li className="text-shiro-offwhite-300">/</li>
              </>
            )}
            <li className="text-shiro-offwhite-900 font-medium" aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      {/* Product Content */}
      <main className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square friendly-radius overflow-hidden bg-shiro-offwhite-100">
                <Image
                  src={product.images[selectedImage] || 'https://via.placeholder.com/600'}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 friendly-radius-sm overflow-hidden border-2 transition-colors ${
                        index === selectedImage
                          ? 'border-shiro-violet-600'
                          : 'border-transparent hover:border-shiro-violet-300'
                      }`}
                      aria-label={`View image ${index + 1}`}
                      aria-current={index === selectedImage ? 'true' : 'false'}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - view ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category & Title */}
              <div>
                {category && (
                  <Link href={`/category/${category.slug}`} className="text-sm text-shiro-violet-600 hover:text-shiro-violet-700 font-medium mb-2 inline-block">
                    {category.name}
                  </Link>
                )}
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-shiro-offwhite-900 mb-2">
                  {product.name}
                </h1>
              </div>

              {/* Price & Stock */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white friendly-radius border border-shiro-offwhite-200">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-display font-bold text-shiro-violet-600">
                    {formatPrice(currentPrice)}
                  </span>
                  {currentVariant?.price_override && currentVariant.price_override > product.base_price && (
                    <span className="text-sm text-shiro-offwhite-500 line-through">
                      {formatPrice(product.base_price)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {isOutOfStock ? (
                    <span className="inline-flex items-center px-3 py-1 friendly-radius-sm bg-red-50 text-red-700 text-sm font-medium">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                      Out of Stock
                    </span>
                  ) : isLowStock ? (
                    <span className="inline-flex items-center px-3 py-1 friendly-radius-sm bg-yellow-50 text-yellow-700 text-sm font-medium">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                      Only {currentStock} left!
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-3 py-1 friendly-radius-sm bg-green-50 text-green-700 text-sm font-medium">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      In Stock
                    </span>
                  )}
                </div>
              </div>

              {/* Variant Selector */}
              {variants.length > 0 && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-shiro-offwhite-700">Select Option</label>
                  <div className="flex flex-wrap gap-2">
                    {variants.map(variant => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-4 py-2 friendly-radius-sm border-2 font-medium text-sm transition-all ${
                          selectedVariant?.id === variant.id
                            ? 'border-shiro-violet-600 bg-shiro-violet-50 text-shiro-violet-700'
                            : 'border-shiro-offwhite-300 text-shiro-offwhite-700 hover:border-shiro-violet-300'
                        }`}
                        aria-pressed={selectedVariant?.id === variant.id}
                      >
                        {Object.values(variant.attributes).join(' / ')}
                        {variant.price_override && variant.price_override !== product.base_price && (
                          <span className="ml-2 text-xs text-shiro-violet-600">
                            (+{formatPrice(variant.price_override - product.base_price)})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-shiro-offwhite-700">Quantity</label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-shiro-offwhite-300 friendly-radius-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="w-12 h-12 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4"/></svg>
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      min={1}
                      max={currentStock || 99}
                      className="w-16 h-12 text-center border-x border-shiro-offwhite-300 bg-white focus:outline-none text-shiro-offwhite-900 font-medium"
                      aria-label="Quantity"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(currentStock || 99, quantity + 1))}
                      disabled={currentStock > 0 && quantity >= currentStock}
                      className="w-12 h-12 flex items-center justify-center text-shiro-offwhite-600 hover:bg-shiro-offwhite-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Increase quantity"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                    </button>
                  </div>
                  {currentStock > 0 && currentStock <= 10 && (
                    <span className="text-sm text-shiro-offwhite-500">({currentStock} available)</span>
                  )}
                </div>
              </div>

              {/* Add to Cart / Buy Now */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-shiro-offwhite-200">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="btn-primary flex-1 py-4 text-lg"
                >
                  {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="btn-outline flex-1 py-4 text-lg"
                >
                  Buy Now
                </button>
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap gap-4 text-sm text-shiro-offwhite-600">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                  <span>COD Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  <span>7-Day Returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  <span>Free Shipping ₹1999+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Details */}
          <div className="mt-12 lg:mt-16">
            <div className="border border-shiro-offwhite-200 friendly-radius overflow-hidden">
              <div className="border-b border-shiro-offwhite-200">
                <nav className="flex gap-1 p-1 bg-shiro-offwhite-50" aria-label="Product details tabs">
                  <button className="tab-btn px-4 py-3 text-sm font-medium friendly-radius-sm text-shiro-violet-600 bg-white shadow-sm">Description</button>
                  <button className="tab-btn px-4 py-3 text-sm font-medium friendly-radius-sm text-shiro-offwhite-500 hover:text-shiro-offwhite-700">Specifications</button>
                  <button className="tab-btn px-4 py-3 text-sm font-medium friendly-radius-sm text-shiro-offwhite-500 hover:text-shiro-offwhite-700">Shipping & Returns</button>
                  <button className="tab-btn px-4 py-3 text-sm font-medium friendly-radius-sm text-shiro-offwhite-500 hover:text-shiro-offwhite-700">Reviews</button>
                </nav>
              </div>
              <div className="p-6 lg:p-8">
                <div className="prose prose-shiro max-w-none">
                  <p className="text-shiro-offwhite-700 leading-relaxed mb-4">{product.description}</p>
                  <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-3">Key Features</h3>
                  <ul className="list-disc list-inside space-y-2 text-shiro-offwhite-700">
                    <li>Premium quality materials, safe for children</li>
                    <li>Designed for developmental play and learning</li>
                    <li>Meets Indian and international safety standards</li>
                    <li>Easy to clean and maintain</li>
                    <li>Perfect gift for birthdays and special occasions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}