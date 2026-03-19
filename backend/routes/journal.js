const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Journal = require('../models/Journal');
const axios = require('axios');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001';

router.post('/', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    // call AI sentiment endpoint
    let sentiment = null;
    try {
      const r = await axios.post(`${AI_URL}/sentiment`, { text: content });
      sentiment = r.data;
    } catch (e) {
      console.warn('AI service sentiment failed', e.toString());
    }
    const entry = new Journal({ userId: req.userId, title, content, sentiment });
    await entry.save();
    res.json({ ok: true, entry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const items = await Journal.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(200);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
