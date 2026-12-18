import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function GET() {
  const supabase = createClient()
  
  try {
    // Test database connection
    const { data, error } = await supabase.from('categories').select('count').limit(1).single()
    
    if (error) {
      return NextResponse.json(
        { status: 'unhealthy', database: 'disconnected', error: error.message },
        { status: 503 }
      )
    }

    // Test auth
    const { data: { session } } = await supabase.auth.getSession()

    return NextResponse.json({
      status: 'healthy',
      database: 'connected',
      auth: session ? 'authenticated' : 'unauthenticated',
      timestamp: new Date().toISOString()
    })
  } catch (err) {
    return NextResponse.json(
      { status: 'unhealthy', error: 'Internal server error' },
      { status: 500 }
    )
  }
}