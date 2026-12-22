'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { mockCategories } from '@/lib/mock-data'

export function Header() {
  const { itemCount, openCart } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-shiro-offwhite-200 shadow-sm">
      {/* Top Bar */}
      <div className="hidden lg:block bg-shiro-violet-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          Free shipping on orders over ₹1,999 • COD available • Easy 7-day returns
        </div>
      </div>

      {/* Main Header */}
      <nav className="bg-white" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2" aria-label="Shiro Toys Home">
              <div className="w-10 h-10 friendly-radius bg-shiro-violet-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-shiro-offwhite-900 hidden sm:block">Shiro Toys</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-8">
              <Link href="/shop" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600 transition-colors">Shop</Link>
              <div className="relative group">
                <button className="flex items-center gap-1 text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600 transition-colors">
                  Categories
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div className="absolute left-0 top-full mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white friendly-radius shadow-lg border border-shiro-offwhite-200 py-2 z-50">
                  {mockCategories.map(cat => (
                    <Link key={cat.id} href={`/category/${cat.slug}`} className="block px-4 py-2 text-sm text-shiro-offwhite-700 hover:bg-shiro-violet-50 hover:text-shiro-violet-600 transition-colors">
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/about" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600 transition-colors">About</Link>
              <Link href="/contact" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600 transition-colors">Contact</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link href="/auth/login" className="hidden sm:block btn-secondary text-sm px-4 py-2">Sign In</Link>
              <Link href="/auth/signup" className="hidden sm:block btn-primary text-sm px-4 py-2">Get Started</Link>
              
              <button
                onClick={openCart}
                className="relative p-2 text-shiro-offwhite-700 hover:text-shiro-violet-600 transition-colors"
                aria-label={`Shopping cart, ${itemCount} items`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 friendly-radius-full bg-shiro-violet-600 text-white text-xs font-bold flex items-center justify-center">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Categories Bar */}
        <div className="lg:hidden border-t border-shiro-offwhite-200">
          <div className="overflow-x-auto pb-2 px-4" style={{ scrollbarWidth: 'none' }}>
            <div className="flex gap-3 min-w-max py-2">
              {mockCategories.map(cat => (
                <Link key={cat.id} href={`/category/${cat.slug}`} className="whitespace-nowrap px-3 py-1.5 text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600 rounded-full bg-shiro-offwhite-100 hover:bg-shiro-violet-50 transition-colors">
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}