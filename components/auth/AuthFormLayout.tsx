import Link from 'next/link'

interface AuthFormLayoutProps {
  children: React.ReactNode
  footerLinks: { href: string; label: string }[]
}

export function AuthFormLayout({ children, footerLinks }: AuthFormLayoutProps) {
  return (
    <div className="flex flex-col gap-6">
      {children}
      <p className="text-center text-sm text-slate-500 dark:text-slate-400">
        {footerLinks.map((link, i) => (
          <span key={link.href}>
            {i > 0 && ' · '}
            <Link
              href={link.href}
              className="font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    </div>
  )
}
