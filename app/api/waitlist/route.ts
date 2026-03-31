import { supabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email, source, neuroType } = await req.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const { error } = await supabase.from('waitlist').insert({
      email: email.toLowerCase().trim(),
      source: source || 'website',
      neuro_type: neuroType || null,
    })

    if (error) {
      // Duplicate email — treat as success (don't reveal existing emails)
      if (error.code === '23505') {
        return NextResponse.json({ success: true, message: "You're on the list." })
      }
      // Table missing or RLS blocking — log detail server-side
      console.error('Supabase insert error:', error.code, error.message)
      return NextResponse.json(
        { error: 'Something went wrong. Please try again.' },
        { status: 500 }
      )
    }

    // Best-effort count — don't fail if the function doesn't exist yet
    let count: number | null = null
    try {
      const { data } = await supabase.rpc('get_waitlist_count')
      count = data ?? null
    } catch {
      // ignore
    }

    return NextResponse.json({
      success: true,
      message: "You're on the list.",
      count,
    })
  } catch (err) {
    console.error('Waitlist error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
