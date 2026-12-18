import { createBrowserClient, createServerClient, type CookieOptions } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

export function createServerSupabaseClient(cookies: () => Promise<{ get: (name: string) => { value: string } | undefined; set: (name: string, value: string, options: CookieOptions) => void; delete: (name: string, options: CookieOptions) => void }>) {
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      async get(name: string) {
        const cookieStore = await cookies()
        return cookieStore.get(name)?.value
      },
      async set(name: string, value: string, options: CookieOptions) {
        const cookieStore = await cookies()
        cookieStore.set(name, value, options)
      },
      async remove(name: string, options: CookieOptions) {
        const cookieStore = await cookies()
        cookieStore.delete(name, options)
      },
    },
  })
}

export function createServiceClient() {
  if (!supabaseServiceKey) {
    throw new Error('Missing Supabase service role key')
  }
  return createBrowserClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

export const supabase = createClient()