const express = require('express');
const router  = express.Router();
const { body, validationResult } = require('express-validator');
const { sendMail } = require('../utils/mailer');

const validate = [
  body('name')    .trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email')   .trim().isEmail().withMessage('Valid email required').normalizeEmail(),
  body('phone')   .trim().notEmpty().withMessage('Phone is required').isLength({ max: 20 }),
  body('packageName').optional().trim().isLength({ max: 200 }),
  body('travelers') .optional().isInt({ min: 1, max: 100 }),
  body('message')   .optional().trim().isLength({ max: 2000 }),
];

router.post('/', validate, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }

  const { name, email, phone, packageName, travelDate, travelers, message } = req.body;

  try {
    await sendMail({
      subject: `New Inquiry — ${packageName || 'General'} from ${name}`,
      text: `Package  : ${packageName}\nName     : ${name}\nEmail    : ${email}\nPhone    : ${phone}\nDate     : ${travelDate || 'Flexible'}\nTravelers: ${travelers || 2}\n\nMessage:\n${message || 'None'}`,
    });
  } catch (e) { console.error('Mail error:', e.message); }

  res.json({ success: true, message: 'Inquiry sent! We will contact you within 24 hours.' });
});

module.exports = router;
