const express = require('express');
const router = express.Router();
const Venture = require('../models/ventureModel');

// GET /api/ventures
router.get('/', async (req, res) => {
  try {
    const data = await Venture.getAll();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal ambil data venture' });
  }
});

module.exports = router;