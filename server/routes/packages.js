// server/routes/packages.js
const express  = require('express');
const router   = express.Router();
const packages = require('../data/packages');

// GET /api/packages — all packages, optional ?category= filter
router.get('/', (req, res) => {
  const { category } = req.query;
  const data = category
    ? packages.filter(p => p.category === category)
    : packages;
  res.json({ success: true, data });
});

// GET /api/packages/:id — single package
router.get('/:id', (req, res) => {
  const pkg = packages.find(p => p.id === parseInt(req.params.id));
  if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
  res.json({ success: true, data: pkg });
});

module.exports = router;
