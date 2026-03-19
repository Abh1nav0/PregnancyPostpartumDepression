const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const MoodEntry = require('../models/MoodEntry');

router.post('/', auth, async (req, res) => {
  try {
    const { mood, score, notes } = req.body;
    const entry = new MoodEntry({ userId: req.userId, mood, score, notes });
    await entry.save();
    res.json({ ok: true, entry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const items = await MoodEntry.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(200);
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
