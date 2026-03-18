'use client'

import Link from 'next/link'
import type { User } from '@supabase/supabase-js'
import { Button } from '@/components/ui/Button'
import { signOut } from '@/actions/auth'

interface HeaderAuthProps {
  user: User | null
}

export function HeaderAuth({ user }: HeaderAuthProps) {
  if (user) {
    return (
      <nav className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost">Dashboard</Button>
        </Link>
        <Link href="/account">
          <Button variant="ghost">Account</Button>
        </Link>
        <form action={signOut}>
          <Button variant="outline" type="submit">
            Sign out
          </Button>
        </form>
      </nav>
    )
  }

  return (
    <nav className="flex items-center gap-3">
      <Link href="/login">
        <Button variant="ghost">Log in</Button>
      </Link>
      <Link href="/signup">
        <Button variant="primary">Sign up</Button>
      </Link>
    </nav>
  )
}
