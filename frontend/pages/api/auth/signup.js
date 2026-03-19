export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:4000'
  const url = `${BACKEND}/api/auth/signup`

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(req.body ?? {}),
    })
    const text = await r.text()
    res.status(r.status)
    try {
      return res.json(JSON.parse(text))
    } catch {
      return res.send(text)
    }
  } catch (err) {
    console.error(err)
    return res.status(502).json({ error: 'Upstream fetch failed' })
  }
}

