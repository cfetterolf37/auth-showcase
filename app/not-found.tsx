import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 dark:text-white">404</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          This page doesn&apos;t exist.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <Button>Go home</Button>
        </Link>
      </div>
    </div>
  )
}
