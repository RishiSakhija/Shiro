'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useSearchParams } from 'next/navigation'

export default function AuthCallback() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const code = searchParams.get('code')
    const redirectTo = searchParams.get('redirect') || '/'
    const message = searchParams.get('message')

    if (code) {
      const supabase = createClient()
      supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
        if (!error) {
          router.push(redirectTo)
          router.refresh()
        } else {
          router.push(`/auth/login?error=${encodeURIComponent(error.message)}`)
        }
      })
    } else if (message) {
      router.push(`/auth/login?message=${encodeURIComponent(message)}`)
    } else {
      router.push('/')
    }
  }, [router, searchParams])

  return (
    <div className="min-h-screen flex items-center justify-center bg-shiro-offwhite-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-shiro-violet-200 border-t-shiro-violet-600 friendly-radius-full animate-spin mx-auto mb-4" />
        <p className="text-shiro-offwhite-600">Completing sign in...</p>
      </div>
    </div>
  )
}