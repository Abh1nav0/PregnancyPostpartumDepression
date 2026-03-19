import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const r = await axios.post('/api/auth/login', { email, password })
      localStorage.setItem('token', r.data.token)
      window.location.href = '/'
    } catch (err) {
      setError(err?.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-md mx-auto">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-1 text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <Link className="underline underline-offset-4" href="/signup">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              className="input mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              className="input mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              required
            />
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <button disabled={loading} className="btn btn-primary w-full disabled:opacity-60" type="submit">
            {loading ? 'Logging in…' : 'Log in'}
          </button>
          <p className="hint">
            Tip: after login, you can use <span className="font-medium">Assessment</span> and <span className="font-medium">Mood</span> from the top bar.
          </p>
        </form>
      </motion.div>
    </main>
  )
}

