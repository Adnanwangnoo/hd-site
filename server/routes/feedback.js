const express = require('express');
const router  = express.Router();
const { body, validationResult } = require('express-validator');
const feedbackStore = require('../data/feedbackStore');
const { sendMail }  = require('../utils/mailer');

const validate = [
  body('name')    .trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email')   .trim().isEmail().withMessage('Valid email required').normalizeEmail(),
  body('message') .trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }),
  body('rating')  .optional().isInt({ min: 1, max: 5 }),
  body('destination').optional().trim().isLength({ max: 200 }),
];

router.post('/', validate, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }

  const { name, email, destination, rating, message } = req.body;
  const entry = { name, email, destination: destination || '', rating: rating || 5, message, date: new Date() };
  feedbackStore.push(entry);

  try {
    await sendMail({
      subject: `New Feedback from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nDestination: ${destination}\nRating: ${rating}/5\n\n${message}`,
    });
  } catch (e) { console.error('Mail error:', e.message); }

  res.json({ success: true, message: 'Feedback received. Thank you!' });
});

router.get('/', (req, res) => res.json({ success: true, data: feedbackStore }));

module.exports = router;
