import Link from 'next/link'
import { getUser } from '@/lib/auth'
import { HeaderAuth } from './HeaderAuth'

export async function Header() {
  const user = await getUser()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold text-slate-900 dark:text-white"
        >
          Auth Showcase
        </Link>
        <HeaderAuth user={user} />
      </div>
    </header>
  )
}
