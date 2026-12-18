import { createServerSupabaseClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Allow public paths
  const publicPaths = ['/', '/shop', '/category', '/product', '/api/health', '/auth', '/_next', '/favicon.ico']
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path))
  
  if (isPublicPath) {
    return NextResponse.next()
  }

  // Create Supabase client
  const supabase = createServerSupabaseClient(async () => {
    return {
      get: (name: string) => {
        const cookie = request.cookies.get(name)
        return cookie ? { value: cookie.value } : undefined
      },
      set: (name: string, value: string, options: any) => {
        // We'll set cookies in the response
      },
      delete: (name: string, options: any) => {
        // We'll delete cookies in the response
      }
    }
  })

  // For server-side auth check, we need a different approach
  // The actual auth check happens in the layout components
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api/health|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
}