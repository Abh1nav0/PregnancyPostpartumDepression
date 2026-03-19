// Development proxy for backend API — simple wrapper to call backend server

export default async function handler(req, res) {
  const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:4000'
  const url = `${BACKEND}/api/assessments`
  const headers = {}
  if (req.headers?.authorization) headers.authorization = req.headers.authorization
  if (req.headers?.accept) headers.accept = req.headers.accept
  if (req.method !== 'GET' && req.method !== 'HEAD') headers['content-type'] = 'application/json'

  try {
    const r = await fetch(url, {
      method: req.method,
      headers,
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : JSON.stringify(req.body ?? {}),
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
