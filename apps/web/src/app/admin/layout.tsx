import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase'
import { cookies } from 'next/headers'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies()
  const supabase = createServerSupabaseClient(async () => cookieStore)
  
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    redirect('/auth/login?redirect=/admin')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  if (!profile || profile.role !== 'admin') {
    redirect('/403')
  }

  return (
    <div className="min-h-screen bg-shiro-offwhite-50">
      <header className="bg-white border-b border-shiro-offwhite-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <a href="/admin" className="font-display font-bold text-xl text-shiro-violet-600">
                Shiro Admin
              </a>
              <nav className="hidden md:flex items-center gap-6">
                <a href="/admin" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Dashboard</a>
                <a href="/admin/orders" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Orders</a>
                <a href="/admin/products" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Products</a>
                <a href="/admin/stock" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Stock</a>
                <a href="/admin/approvals" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Approvals</a>
                <a href="/admin/audit" className="text-sm font-medium text-shiro-offwhite-700 hover:text-shiro-violet-600">Audit Log</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-shiro-offwhite-600">Admin</span>
              <a href="/auth/logout" className="btn-secondary text-sm px-4 py-2">Logout</a>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}