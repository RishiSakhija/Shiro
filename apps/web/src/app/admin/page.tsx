import { createServerSupabaseClient } from '@/lib/supabase'
import { cookies } from 'next/headers'

async function getStats() {
  const cookieStore = cookies()
  const supabase = createServerSupabaseClient(async () => cookieStore)

  const [
    { count: ordersToday },
    { count: totalOrders },
    { count: pendingApprovals },
    { count: lowStockCount },
    { data: recentOrders },
  ] = await Promise.all([
    supabase.from('orders').select('*', { count: 'exact', head: true }).gte('created_at', new Date().toISOString().split('T')[0]),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('approvals').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.rpc('get_low_stock').then(({ count }) => ({ count: count || 0 })),
    supabase.from('orders').select('*, profiles(name)').order('created_at', { ascending: false }).limit(5),
  ])

  return {
    ordersToday: ordersToday || 0,
    totalOrders: totalOrders || 0,
    pendingApprovals: pendingApprovals || 0,
    lowStockCount: lowStockCount || 0,
    recentOrders: recentOrders || [],
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const statCards = [
    { title: 'Orders Today', value: stats.ordersToday, icon: 'shopping-bag', color: 'shiro-violet' },
    { title: 'Total Orders', value: stats.totalOrders, icon: 'package', color: 'shiro-violet' },
    { title: 'Pending Approvals', value: stats.pendingApprovals, icon: 'alert-circle', color: 'warning' },
    { title: 'Low Stock Items', value: stats.lowStockCount, icon: 'alert-triangle', color: 'error' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-shiro-offwhite-900">Dashboard</h1>
        <p className="text-shiro-offwhite-600 mt-1">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.title} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-shiro-offwhite-600">{stat.title}</p>
                <p className="text-3xl font-display font-bold text-shiro-offwhite-900 mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 friendly-radius bg-${stat.color}-100 flex items-center justify-center`}>
                <svg className={`w-6 h-6 text-${stat.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {stat.icon === 'shopping-bag' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />}
                  {stat.icon === 'package' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />}
                  {stat.icon === 'alert-circle' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />}
                  {stat.icon === 'alert-triangle' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />}
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="card">
          <div className="p-4 border-b border-shiro-offwhite-200 flex items-center justify-between">
            <h2 className="text-lg font-display font-semibold text-shiro-offwhite-900">Recent Orders</h2>
            <a href="/admin/orders" className="text-sm text-shiro-violet-600 hover:text-shiro-violet-700">View All</a>
          </div>
          <div className="divide-y divide-shiro-offwhite-200">
            {stats.recentOrders.length === 0 ? (
              <div className="p-8 text-center text-shiro-offwhite-500">No orders yet</div>
            ) : (
              stats.recentOrders.map((order) => (
                <div key={order.id} className="p-4 flex items-center justify-between hover:bg-shiro-offwhite-50">
                  <div>
                    <p className="font-medium text-shiro-offwhite-900">#{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-shiro-offwhite-500">{order.profiles?.name || 'Customer'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-shiro-violet-600">₹{order.total.toLocaleString('en-IN')}</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'confirmed' ? 'bg-purple-100 text-purple-800' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="p-4 border-b border-shiro-offwhite-200">
            <h2 className="text-lg font-display font-semibold text-shiro-offwhite-900">Quick Actions</h2>
          </div>
          <div className="p-4 space-y-3">
            <a href="/admin/products/new" className="btn-outline w-full justify-center">Add New Product</a>
            <a href="/admin/categories/new" className="btn-outline w-full justify-center">Add Category</a>
            <a href="/admin/approvals" className={`btn-outline w-full justify-center ${stats.pendingApprovals > 0 ? 'border-warning text-warning' : ''}`}>
              {stats.pendingApprovals > 0 ? `Review ${stats.pendingApprovals} Approvals` : 'Review Approvals'}
            </a>
            <a href="/admin/stock" className={`btn-outline w-full justify-center ${stats.lowStockCount > 0 ? 'border-error text-error' : ''}`}>
              {stats.lowStockCount > 0 ? `Check ${stats.lowStockCount} Low Stock Items` : 'Manage Stock'}
            </a>
            <a href="/admin/orders?status=pending" className="btn-outline w-full justify-center">Process Pending Orders</a>
          </div>
        </div>
      </div>
    </div>
  )
}