'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { signIn } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatusBanner } from '@/components/ui/StatusBanner'

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const [state, formAction, isPending] = useActionState(signIn, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {redirectTo && <input type="hidden" name="redirectTo" value={redirectTo} />}
      {state?.error && (
        <StatusBanner variant="error">{state.error}</StatusBanner>
      )}
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state?.fieldErrors?.email?.[0]}
      />
      <div className="space-y-1.5">
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          error={state?.fieldErrors?.password?.[0]}
        />
        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            Forgot password?
          </Link>
        </div>
      </div>
      <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
        Log in
      </Button>
    </form>
  )
}
