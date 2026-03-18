import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const DEFAULT_REDIRECT = '/dashboard'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const code = searchParams.get('code')
  const errorCode = searchParams.get('error_code')
  const next = searchParams.get('next') || DEFAULT_REDIRECT

  // Handle Supabase auth errors (e.g. otp_expired from email prefetching)
  if (errorCode === 'otp_expired') {
    const verifyUrl = new URL('/verify-email', request.url)
    verifyUrl.searchParams.set('error', 'link_expired')
    return NextResponse.redirect(verifyUrl)
  }

  if (errorCode) {
    return NextResponse.redirect(new URL('/login?error=auth', request.url))
  }

  const redirectUrl = new URL(next, request.url)
  if (redirectUrl.pathname.startsWith('//') || !redirectUrl.pathname.startsWith('/')) {
    redirectUrl.pathname = DEFAULT_REDIRECT
  }

  if (code) {
    const response = NextResponse.redirect(redirectUrl)
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options)
            })
          },
        },
      }
    )

    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return response
  }

  return NextResponse.redirect(new URL('/login?error=auth', request.url))
}
