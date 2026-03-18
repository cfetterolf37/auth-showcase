import { requireAuth } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { AccountSignOut } from './AccountSignOut'

export const metadata = {
  title: 'Account',
  description: 'Manage your account and security',
}

export default async function AccountPage() {
  const user = await requireAuth()
  const supabase = await createClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, created_at')
    .eq('id', user.id)
    .maybeSingle()

  const provider = user.app_metadata?.provider
    ? String(user.app_metadata.provider)
    : 'email'

  const createdAt = profile?.created_at || user.created_at
  const createdDate = createdAt
    ? new Date(createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Account
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Manage your account and security settings.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Email
              </dt>
              <dd className="mt-1 text-slate-900 dark:text-white">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Auth provider
              </dt>
              <dd className="mt-1 capitalize text-slate-900 dark:text-white">
                {provider}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Email verified
              </dt>
              <dd className="mt-1 text-slate-900 dark:text-white">
                {user.email_confirmed_at ? (
                  <span className="text-emerald-600 dark:text-emerald-400">Verified</span>
                ) : (
                  <span className="text-amber-600 dark:text-amber-400">Not verified</span>
                )}
              </dd>
            </div>
            {createdDate && (
              <div>
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Account created
                </dt>
                <dd className="mt-1 text-slate-900 dark:text-white">{createdDate}</dd>
              </div>
            )}
          </dl>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sign out</CardTitle>
            <CardDescription>Sign out of your account on this device</CardDescription>
          </CardHeader>
          <AccountSignOut />
        </Card>
      </div>
    </div>
  )
}
