import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import axios from 'axios'
import Link from 'next/link'
import { motion } from 'framer-motion'

const Chart = dynamic(() => import('react-chartjs-2').then((m) => m.Line), { ssr: false })

export default function Track() {
  const [entries, setEntries] = useState([])
  const [mood, setMood] = useState('neutral')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function fetchEntries() {
    try {
      setError('')
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please log in to view and save mood entries.')
        setEntries([])
        return
      }
      const r = await axios.get('/api/mood', { headers: { Authorization: `Bearer ${token}` } })
      setEntries(r.data.items || [])
    } catch (e) {
      console.error(e)
      setError(e?.response?.data?.error || 'Failed to load entries')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEntries()
  }, [])

  async function add() {
    setError('')
    setSaving(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please log in to save a mood entry.')
        return
      }
      const scoreMap = { very_happy: 4, happy: 3, neutral: 2, sad: 1, very_sad: 0 }
      await axios.post(
        '/api/mood',
        { mood, score: scoreMap[mood], notes: '' },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      await fetchEntries()
    } catch (e) {
      console.error(e)
      setError(e?.response?.data?.error || 'Failed to save entry')
    } finally {
      setSaving(false)
    }
  }

  const data = {
    labels: entries.map((e) => new Date(e.createdAt).toLocaleDateString()),
    datasets: [{ label: 'Mood', data: entries.map((e) => e.score), borderColor: '#f472b6', tension: 0.3 }],
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Mood tracker</h2>
            <p className="mt-1 text-sm text-gray-600">Log a daily mood. Over time, patterns become visible.</p>
          </div>
          <button onClick={fetchEntries} className="btn btn-ghost" type="button">
            Refresh
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-black/5 bg-white p-4">
            <label className="label">How are you feeling today?</label>
            <select className="input mt-2" value={mood} onChange={(e) => setMood(e.target.value)}>
              <option value="very_happy">Very Happy</option>
              <option value="happy">Happy</option>
              <option value="neutral">Neutral</option>
              <option value="sad">Sad</option>
              <option value="very_sad">Very Sad</option>
            </select>
            <button
              disabled={saving}
              onClick={add}
              className="btn btn-primary w-full mt-3 disabled:opacity-60"
              type="button"
            >
              {saving ? 'Saving…' : 'Log mood'}
            </button>
            <p className="hint mt-2">You can log multiple times a day if needed.</p>
          </div>

          <div className="md:col-span-2 rounded-2xl border border-black/5 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">Trend</h3>
              <span className="hint">{entries.length ? `${entries.length} entries` : 'No data yet'}</span>
            </div>

            <div className="mt-3">
              {loading ? (
                <p className="text-sm text-gray-600">Loading entries…</p>
              ) : entries.length ? (
                <Chart data={data} />
              ) : (
                <div className="rounded-xl border border-dashed border-black/10 p-6 text-sm text-gray-600">
                  No entries yet. Log your first mood to see a chart.
                </div>
              )}
            </div>
          </div>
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
      </motion.div>
    </div>
  )
}

