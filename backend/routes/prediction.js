const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const axios = require('axios');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001';

// Proxy to AI service prediction endpoint
router.post('/risk', auth, async (req, res) => {
  try {
    // forward payload to AI service: {moodHistory, journals, sleepHours}
    const payload = req.body;
    const r = await axios.post(`${AI_URL}/predict`, payload, { timeout: 5000 });
    res.json({ ok: true, result: r.data });
  } catch (err) {
    console.error('prediction error', err.message);
    res.status(500).json({ error: 'AI prediction failed' });
  }
});

module.exports = router;
