'use client'

import { signOut } from '@/actions/auth'
import { Button } from '@/components/ui/Button'

export function AccountSignOut() {
  return (
    <form action={signOut}>
      <Button type="submit" variant="outline">
        Sign out
      </Button>
    </form>
  )
}
