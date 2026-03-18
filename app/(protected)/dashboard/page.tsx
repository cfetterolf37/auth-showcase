import Link from 'next/link'
import { requireAuth } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const metadata = {
  title: 'Dashboard',
  description: 'Your dashboard',
}

export default async function DashboardPage() {
  const user = await requireAuth()
  const supabase = await createClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, created_at')
    .eq('id', user.id)
    .maybeSingle()

  const displayName =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.email?.split('@')[0] ||
    'there'

  const provider = user.app_metadata?.provider
    ? String(user.app_metadata.provider)
    : 'email'

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back, {displayName}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            You&apos;re signed in and your session is active.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Session info
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {user.email}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Auth provider</dt>
                <dd className="font-medium text-slate-900 dark:text-white capitalize">
                  {provider}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Email verified</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {user.email_confirmed_at ? 'Yes' : 'No'}
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Quick actions
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              <Link href="/account">
                <Button variant="outline" className="w-full justify-center">
                  Account & security
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
