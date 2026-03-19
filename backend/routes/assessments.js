const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Assessment = require('../models/Assessment');

function scoreToRisk(score) {
  if (score >= 20) return 'High';
  if (score >= 10) return 'Moderate';
  return 'Low';
}

router.post('/', auth, async (req, res) => {
  try {
    const { answers } = req.body;
    // simple scoring: assume answers is object with numeric values
    const score = Object.values(answers || {}).reduce((s, v) => s + Number(v || 0), 0);
    const riskLevel = scoreToRisk(score);
    const record = new Assessment({ userId: req.userId, score, answers, riskLevel });
    await record.save();
    res.json({ ok: true, assessment: record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  const items = await Assessment.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(50);
  res.json({ items });
});

module.exports = router;
