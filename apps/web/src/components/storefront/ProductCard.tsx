'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types/database'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    openCart()
  }

  return (
    <article className="card-hover group">
      <Link href={`/product/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
        <div className="relative aspect-square overflow-hidden friendly-radius bg-shiro-offwhite-100">
          <Image
            src={product.images[0] || 'https://via.placeholder.com/400'}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
          {/* Quick Add Button */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleAddToCart}
              className="btn-primary px-6 py-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-200"
            >
              Quick Add
            </button>
          </div>
        </div>
      </Link>
      <div className="p-4">
        <p className="text-xs text-shiro-violet-600 font-medium mb-1 uppercase tracking-wide">
          {product.category_id}
        </p>
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-2 line-clamp-1 group-hover:text-shiro-violet-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <span className="text-lg font-display font-bold text-shiro-violet-600">
            ₹{product.base_price.toLocaleString('en-IN')}
          </span>
          <button
            onClick={handleAddToCart}
            className="btn-primary text-sm px-4 py-2"
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  )
}