import '../styles/globals.css'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function App({ Component, pageProps }) {
  const [token, setToken] = useState(null)

  useEffect(() => {
    setToken(localStorage.getItem('token'))
  }, [])

  function logout() {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(244,114,182,0.20),transparent_40%),radial-gradient(900px_circle_at_80%_10%,rgba(251,191,36,0.14),transparent_45%)]">
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/50 bg-white/70 border-b border-black/5">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-gray-900">
            Postpartum Support
          </Link>
          <nav className="flex items-center gap-2">
            <Link className="btn btn-ghost" href="/check">
              Assessment
            </Link>
            <Link className="btn btn-ghost" href="/track">
              Mood
            </Link>
            {token ? (
              <button className="btn btn-ghost" onClick={logout} type="button">
                Log out
              </button>
            ) : (
              <>
                <Link className="btn btn-ghost" href="/login">
                  Log in
                </Link>
                <Link className="btn btn-primary" href="/signup">
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <Component {...pageProps} />
      </div>
    </div>
  )
}

