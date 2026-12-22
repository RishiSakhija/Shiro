import { notFound } from 'next/navigation'
import { getCategoryBySlug, getProductsByCategory, mockCategories } from '@/lib/mock-data'
import { ProductCard } from '@/components/storefront/ProductCard'
import { CategoryFilter } from '@/components/storefront/CategoryFilter'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return { title: 'Category Not Found' }
  return {
    title: `${category.name} - Shiro Toys`,
    description: `Browse our collection of ${category.name.toLowerCase()}. ${category.description}`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = getProductsByCategory(slug)

  return (
    <div className="min-h-screen bg-shiro-offwhite-50">
      {/* Category Header */}
      <section className="relative bg-gradient-to-br from-shiro-violet-600 via-shiro-violet-700 to-shiro-violet-800 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link href="/shop" className="hover:underline">Shop</Link>
              <span>/</span>
              <span className="font-medium" aria-current="page">{category.name}</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4">
              {category.name}
            </h1>
            <p className="text-lg text-shiro-violet-100 max-w-2xl">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Category Content */}
      <section className="py-8 lg:py-12 -mt-8 lg:-mt-12">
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
                  Showing <span className="font-semibold text-shiro-offwhite-900">{products.length}</span> products in {category.name}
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
                {products.length === 0 ? (
                  <div className="col-span-full text-center py-16">
                    <svg className="w-16 h-16 mx-auto text-shiro-offwhite-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-lg text-shiro-offwhite-600 mb-2">No products found</p>
                    <p className="text-shiro-offwhite-500">Try adjusting your filters or browse other categories.</p>
                  </div>
                ) : (
                  products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))
                )}
              </div>

              {/* Pagination */}
              {products.length > 12 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button className="btn-outline px-4 py-2" disabled>Previous</button>
                  <button className="btn-primary px-4 py-2">1</button>
                  <button className="btn-outline px-4 py-2">2</button>
                  <button className="btn-outline px-4 py-2">3</button>
                  <span className="px-2 text-shiro-offwhite-400">...</span>
                  <button className="btn-outline px-4 py-2">5</button>
                  <button className="btn-outline px-4 py-2">Next</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}