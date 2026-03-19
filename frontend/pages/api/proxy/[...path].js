import { NextResponse } from 'next/server'

export default async function handler(req, res) {
  const { path } = req.query
  const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000'
  const url = `${BACKEND}/${path.join('/')}`
  const init = { method: req.method, headers: { ...(req.headers || {}) } }
  if (req.method !== 'GET' && req.method !== 'HEAD') init.body = JSON.stringify(req.body)
  try {
    const r = await fetch(url, init)
    const content = await r.text()
    res.status(r.status)
    try { return res.json(JSON.parse(content)) } catch(e) { return res.send(content) }
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
