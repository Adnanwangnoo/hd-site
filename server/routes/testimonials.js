// server/routes/testimonials.js
const express      = require('express');
const router       = express.Router();
const testimonials = require('../data/testimonials');

// GET /api/testimonials
router.get('/', (req, res) => {
  res.json({ success: true, data: testimonials });
});

module.exports = router;
