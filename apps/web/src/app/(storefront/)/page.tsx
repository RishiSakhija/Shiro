import { createClient } from '@/lib/supabase'

async function getCategories() {
  const supabase = createClient()
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order')
  return data || []
}

async function getFeaturedProducts() {
  const supabase = createClient()
  const { data } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('is_active', true)
    .limit(8)
  return data || []
}

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts()
  ])

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-shiro-violet-600 via-shiro-violet-700 to-shiro-violet-800 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6">
              Toys That Spark <span className="text-shiro-violet-200">Joy</span>
            </h1>
            <p className="text-lg sm:text-xl text-shiro-violet-100 mb-10 max-w-2xl mx-auto">
              Discover premium toys for every age. Educational, creative, and endlessly fun — delivered to your door across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/shop" className="btn-primary text-lg px-8 py-4">
                Shop Now
              </a>
              <a href="/categories" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white/10">
                Browse Categories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-shiro-offwhite-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-shiro-offwhite-600 max-w-2xl mx-auto">
              Find the perfect toy for every interest and age group
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`/category/${category.slug}`}
                className="group card-hover p-6 text-center"
              >
                <div className="relative w-24 h-24 mx-auto mb-4 friendly-radius overflow-hidden bg-shiro-violet-50">
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-display font-semibold text-shiro-offwhite-900 group-hover:text-shiro-violet-600 transition-colors">
                  {category.name}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 lg:py-24 bg-shiro-offwhite-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-shiro-offwhite-900 mb-2">
                Featured Toys
              </h2>
              <p className="text-shiro-offwhite-600">Handpicked favorites from our collection</p>
            </div>
            <a href="/shop" className="btn-outline mt-4 sm:mt-0">
              View All Products
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <article key={product.id} className="card-hover group">
                <div className="relative aspect-square overflow-hidden friendly-radius bg-shiro-offwhite-100">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-shiro-violet-600 font-medium mb-1">
                    {product.categories?.name || 'Toys'}
                  </p>
                  <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-2 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-display font-bold text-shiro-violet-600">
                      ₹{product.base_price.toLocaleString('en-IN')}
                    </span>
                    <button className="btn-primary text-sm px-4 py-2">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-white border-y border-shiro-offwhite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="w-16 h-16 mx-auto mb-4 friendly-radius bg-shiro-violet-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-1">Free Shipping</h3>
              <p className="text-sm text-shiro-offwhite-600">On orders over ₹1999</p>
            </div>
            <div className="p-4">
              <div className="w-16 h-16 mx-auto mb-4 friendly-radius bg-shiro-violet-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-1">Secure Payment</h3>
              <p className="text-sm text-shiro-offwhite-600">COD & Online options</p>
            </div>
            <div className="p-4">
              <div className="w-16 h-16 mx-auto mb-4 friendly-radius bg-shiro-violet-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-1">Easy Returns</h3>
              <p className="text-sm text-shiro-offwhite-600">7-day return policy</p>
            </div>
            <div className="p-4">
              <div className="w-16 h-16 mx-auto mb-4 friendly-radius bg-shiro-violet-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-shiro-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-shiro-offwhite-900 mb-1">Quality Guaranteed</h3>
              <p className="text-sm text-shiro-offwhite-600">Curated premium toys</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 lg:py-24 bg-shiro-violet-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Join the Shiro Family
          </h2>
          <p className="text-shiro-violet-100 mb-8">
            Get exclusive offers, new arrival alerts, and parenting tips delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/api/newsletter" method="POST">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 friendly-radius bg-white text-shiro-offwhite-900 placeholder-shiro-offwhite-400 focus:outline-none focus:ring-2 focus:ring-shiro-violet-300"
              required
            />
            <button type="submit" className="btn-primary px-8 py-4 white-space-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}