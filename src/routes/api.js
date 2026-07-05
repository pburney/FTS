'use strict';

const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { getDb } = require('../db/db');
const { NATIONAL_DENOMINATOR, STATE_NAMES, getStateDenominator } = require('../data/states');
const { TURNSTILE_WORKER_URL } = require('../config');

const router = express.Router();

const joinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests' },
});

const VALID_STATES = new Set(Object.keys(STATE_NAMES));

// POST /api/join
router.post('/join', joinLimiter, async (req, res) => {
  const { device_id, state, token } = req.body;

  if (!device_id || typeof device_id !== 'string' || device_id.length > 64) {
    return res.status(400).json({ error: 'Invalid device_id' });
  }

  if (TURNSTILE_WORKER_URL) {
    if (!token || typeof token !== 'string') {
      return res.status(400).json({ error: 'Verification required' });
    }
    try {
      const verifyRes = await fetch(TURNSTILE_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, remoteip: req.ip }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return res.status(400).json({ error: 'Verification failed. Please try again.' });
      }
    } catch (err) {
      return res.status(502).json({ error: 'Verification service unavailable. Please try again.' });
    }
  }

  const stateCode = state && VALID_STATES.has(state.toUpperCase())
    ? state.toUpperCase()
    : null;

  const db = getDb();
  const upsert = db.prepare(`
    INSERT INTO participants (device_id, state)
    VALUES (?, ?)
    ON CONFLICT(device_id) DO UPDATE SET state = excluded.state
  `);
  upsert.run(device_id, stateCode);

  res.json({ ok: true });
});

// GET /api/stats
router.get('/stats', (req, res) => {
  const db = getDb();

  const { count } = db.prepare('SELECT COUNT(*) as count FROM participants').get();
  const nationalPct = count / NATIONAL_DENOMINATOR;

  const stateRows = db.prepare(`
    SELECT state, COUNT(*) as count
    FROM participants
    WHERE state IS NOT NULL
    GROUP BY state
    ORDER BY count DESC
  `).all();

  const states = stateRows.map(row => ({
    code: row.state,
    name: STATE_NAMES[row.state] || row.state,
    count: row.count,
    denominator: getStateDenominator(row.state),
    pct: row.count / (getStateDenominator(row.state) || 1),
  }));

  res.json({
    count,
    denominator: NATIONAL_DENOMINATOR,
    pct: nationalPct,
    states,
  });
});

// GET /api/status/:device_id
router.get('/status/:device_id', (req, res) => {
  const { device_id } = req.params;
  const db = getDb();
  const row = db.prepare('SELECT state FROM participants WHERE device_id = ?').get(device_id);
  if (!row) return res.json({ joined: false });
  res.json({ joined: true, state: row.state || null });
});

module.exports = router;
