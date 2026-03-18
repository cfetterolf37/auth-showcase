import Link from 'next/link'
import { getUser } from '@/lib/auth'
import { Button } from '@/components/ui/Button'

export const metadata = {
  title: 'Auth Showcase',
  description: 'A production-minded authentication demo built with Next.js and Supabase',
}

export default async function HomePage() {
  const user = await getUser()

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.12),transparent)]" />
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Auth done right
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            A portfolio-quality authentication showcase demonstrating complete auth flows,
            security best practices, and polished UI. Built with Next.js, Supabase, and TypeScript.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button>Go to Dashboard</Button>
                </Link>
                <Link href="/account">
                  <Button variant="outline">Account</Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/signup">
                  <Button>Get started</Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline">Log in</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-4xl">
          <h2 className="text-center text-2xl font-semibold text-slate-900 dark:text-white">
            What&apos;s included
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Email & password',
                description: 'Sign up, log in, and password reset with email verification.',
              },
              {
                title: 'Google OAuth',
                description: 'One-click sign in with Google. No password to remember.',
              },
              {
                title: 'Protected routes',
                description: 'Server-side protection with redirects and session refresh.',
              },
              {
                title: 'Row Level Security',
                description: 'Postgres RLS policies so users only access their own data.',
              },
              {
                title: 'Profiles table',
                description: 'Auto-created profiles linked to auth.users with a trigger.',
              },
              {
                title: 'Production patterns',
                description: 'Validation, error handling, and defense-in-depth practices.',
              },
            ].map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-slate-200/60 bg-white/50 p-6 dark:border-slate-700/60 dark:bg-slate-900/30"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
