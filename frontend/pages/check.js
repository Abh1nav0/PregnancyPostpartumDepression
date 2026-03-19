import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function Check() {
  const questions = useMemo(
    () => [
      {
        id: 'q1',
        label: 'In the past two weeks, how often have you felt down or depressed?',
      },
      {
        id: 'q2',
        label: 'In the past two weeks, how often have you felt little interest or pleasure in doing things?',
      },
      {
        id: 'q3',
        label: 'In the past two weeks, how often have you felt anxious, on edge, or unable to relax?',
      },
    ],
    [],
  )

  const options = useMemo(
    () => [
      { value: 0, label: 'Not at all' },
      { value: 1, label: 'Several days' },
      { value: 2, label: 'More than half the days' },
      { value: 3, label: 'Nearly every day' },
    ],
    [],
  )

  const [answers, setAnswers] = useState({ q1: 0, q2: 0, q3: 0 })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = answers.q1 + answers.q2 + answers.q3

  const band = useMemo(() => {
    if (total <= 2) return { label: 'Low', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
    if (total <= 5) return { label: 'Mild', cls: 'bg-amber-50 text-amber-700 border-amber-200' }
    if (total <= 7) return { label: 'Moderate', cls: 'bg-orange-50 text-orange-700 border-orange-200' }
    return { label: 'High', cls: 'bg-red-50 text-red-700 border-red-200' }
  }, [total])

  async function submit() {
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please log in first to save your assessment.')
        return
      }
      const r = await axios.post(
        '/api/assessments',
        { answers },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setResult(r.data.assessment)
    } catch (e) {
      console.error(e)
      setError(e?.response?.data?.error || 'Submit failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Self assessment</h2>
            <p className="mt-1 text-sm text-gray-600">
              Quick check-in. Your answers help personalize what you do next.
            </p>
          </div>
          <div className={`shrink-0 border rounded-full px-3 py-1 text-sm font-medium ${band.cls}`}>
            {band.label} ({total}/9)
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {questions.map((q) => (
            <div key={q.id} className="rounded-2xl border border-black/5 bg-white p-4">
              <label className="label">{q.label}</label>
              <select
                className="input mt-2"
                value={answers[q.id]}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    [q.id]: Number(e.target.value),
                  }))
                }
              >
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {error && (
          <div className="mt-4 alert alert-error">
            <div className="flex items-center justify-between gap-3">
              <span>{error}</span>
              {error.toLowerCase().includes('log in') && (
                <Link className="underline underline-offset-4" href="/login">
                  Log in
                </Link>
              )}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <button onClick={() => setAnswers({ q1: 0, q2: 0, q3: 0 })} className="btn btn-ghost" type="button">
            Reset
          </button>
          <button disabled={loading} onClick={submit} className="btn btn-primary disabled:opacity-60" type="button">
            {loading ? 'Saving…' : 'Save assessment'}
          </button>
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-black/5 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">Result</h3>
              <span className="hint">Saved to your account</span>
            </div>
            <pre className="mt-3 text-xs overflow-auto">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </motion.div>
    </div>
  )
}

