import { mockCategories, mockProducts, getProductsByCategory } from '@/lib/mock-data'
import { ProductCard } from '@/components/storefront/ProductCard'
import { CategoryFilter } from '@/components/storefront/CategoryFilter'

export const metadata = {
  title: 'Shop All Toys - Shiro Toys',
  description: 'Browse our complete collection of premium toys for kids. Filter by category, price, and age.',
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-shiro-offwhite-50">
      {/* Page Header */}
      <section className="bg-white border-b border-shiro-offwhite-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-shiro-offwhite-900 mb-4">
              All Toys
            </h1>
            <p className="text-lg text-shiro-offwhite-600">
              Discover our complete collection of premium toys. Filter by category to find exactly what you're looking for.
            </p>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <CategoryFilter />
              
              {/* Price Filter */}
              <div className="mt-8 p-4 bg-white friendly-radius border border-shiro-offwhite-200">
                <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-4">Price Range</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Under ₹500', min: 0, max: 500 },
                    { label: '₹500 - ₹1,000', min: 500, max: 1000 },
                    { label: '₹1,000 - ₹2,000', min: 1000, max: 2000 },
                    { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
                    { label: 'Above ₹5,000', min: 5000, max: Infinity },
                  ].map(range => (
                    <label key={range.label} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-shiro-violet-600 border-shiro-offwhite-300 rounded focus:ring-shiro-violet-500" />
                      <span className="text-sm text-shiro-offwhite-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Filter */}
              <div className="mt-6 p-4 bg-white friendly-radius border border-shiro-offwhite-200">
                <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-4">Age Group</h3>
                <div className="space-y-3">
                  {['0-2 years', '3-5 years', '6-8 years', '9-12 years', '13+ years'].map(age => (
                    <label key={age} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-shiro-violet-600 border-shiro-offwhite-300 rounded focus:ring-shiro-violet-500" />
                      <span className="text-sm text-shiro-offwhite-700">{age}</span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              {/* Results Info & Sort */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <p className="text-sm text-shiro-offwhite-600">
                  Showing <span className="font-semibold text-shiro-offwhite-900">{mockProducts.length}</span> products
                </p>
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm text-shiro-offwhite-600">Sort by:</label>
                  <select id="sort" className="input-field py-2 px-3 text-sm w-auto">
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="product-grid">
                {mockProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-10 flex items-center justify-center gap-2">
                <button className="btn-outline px-4 py-2" disabled>Previous</button>
                <button className="btn-primary px-4 py-2">1</button>
                <button className="btn-outline px-4 py-2">2</button>
                <button className="btn-outline px-4 py-2">3</button>
                <span className="px-2 text-shiro-offwhite-400">...</span>
                <button className="btn-outline px-4 py-2">5</button>
                <button className="btn-outline px-4 py-2">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}