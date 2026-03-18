export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="flex h-full flex-col justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-12">
          <div className="max-w-md">
            <h2 className="text-2xl font-semibold text-white">
              Production-ready auth
            </h2>
            <p className="mt-4 text-slate-300">
              This demo showcases complete authentication flows with email verification,
              OAuth, password reset, and protected routes. Built with defense-in-depth
              security practices.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-slate-400">
              {[
                'Email/password with verification',
                'Google OAuth',
                'Forgot & reset password',
                'Row Level Security',
                'Server-side session refresh',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg
                    className="h-5 w-5 shrink-0 text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center px-4 py-12 lg:px-12">
        {children}
      </div>
    </div>
  )
}
