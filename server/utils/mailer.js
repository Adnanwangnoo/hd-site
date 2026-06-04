// server/utils/mailer.js
const nodemailer = require('nodemailer');

const createTransport = () => {
  return nodemailer.createTransport({
    host:   process.env.EMAIL_HOST  || 'smtp.gmail.com',
    port:   parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

/**
 * Send a feedback notification email to the admin
 */
const sendFeedbackEmail = async (data) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️  Email not configured — skipping email send.');
    return;
  }

  const transporter = createTransport();

  const stars = '★'.repeat(data.rating) + '☆'.repeat(5 - data.rating);

  await transporter.sendMail({
    from:    `"Holiday Designers" <${process.env.EMAIL_USER}>`,
    to:      process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: `⭐ New Feedback from ${data.name} — Holiday Designers`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#f8f3ec;padding:32px;border-radius:12px;">
        <h2 style="color:#1a3c5e;font-family:Georgia,serif;">New Feedback Received</h2>
        <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;">
          <tr><td style="padding:12px 16px;font-weight:600;color:#6b7a8d;width:140px;">Name</td><td style="padding:12px 16px;">${data.name}</td></tr>
          <tr style="background:#f8f3ec;"><td style="padding:12px 16px;font-weight:600;color:#6b7a8d;">Email</td><td style="padding:12px 16px;">${data.email}</td></tr>
          <tr><td style="padding:12px 16px;font-weight:600;color:#6b7a8d;">Destination</td><td style="padding:12px 16px;">${data.destination || 'Not specified'}</td></tr>
          <tr style="background:#f8f3ec;"><td style="padding:12px 16px;font-weight:600;color:#6b7a8d;">Rating</td><td style="padding:12px 16px;font-size:1.2rem;color:#e8a020;">${stars}</td></tr>
          <tr><td style="padding:12px 16px;font-weight:600;color:#6b7a8d;vertical-align:top;">Message</td><td style="padding:12px 16px;">${data.message}</td></tr>
        </table>
        <p style="color:#6b7a8d;font-size:12px;margin-top:24px;">Received at ${new Date().toLocaleString('en-IN')}</p>
      </div>
    `
  });
};

/**
 * Send inquiry confirmation to user
 */
const sendInquiryEmail = async (data) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️  Email not configured — skipping email send.');
    return;
  }

  const transporter = createTransport();

  await transporter.sendMail({
    from:    `"Holiday Designers" <${process.env.EMAIL_USER}>`,
    to:      data.email,
    subject: `🌍 We received your inquiry — Holiday Designers`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#1a3c5e;padding:40px;border-radius:12px;color:#fff;">
        <h2 style="font-family:Georgia,serif;color:#e8a020;margin-bottom:8px;">Holiday Designers</h2>
        <p style="color:rgba(255,255,255,0.7);font-size:13px;margin-bottom:32px;">✦ Crafting journeys that stay with you forever</p>
        <h3 style="margin-bottom:16px;">Hi ${data.name}, we got your inquiry! 🎉</h3>
        <p style="color:rgba(255,255,255,0.85);line-height:1.7;">Thank you for reaching out to us about <strong style="color:#e8a020;">${data.packageName || 'your dream trip'}</strong>. Our travel expert will get back to you within <strong>24 hours</strong>.</p>
        <div style="margin:28px 0;padding:20px;background:rgba(255,255,255,0.08);border-radius:10px;">
          <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.7);">Need urgent help? Chat with us directly:</p>
          <a href="https://wa.me/${process.env.WHATSAPP_NUMBER}" style="display:inline-block;margin-top:12px;padding:10px 24px;background:#25d366;color:#fff;border-radius:50px;text-decoration:none;font-weight:600;">Chat on WhatsApp</a>
        </div>
        <p style="color:rgba(255,255,255,0.5);font-size:12px;border-top:1px solid rgba(255,255,255,0.1);padding-top:24px;margin-top:32px;">Holiday Designers · New Delhi, India</p>
      </div>
    `
  });
};

module.exports = { sendFeedbackEmail, sendInquiryEmail };
