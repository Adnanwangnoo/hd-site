// ─────────────────────────────────────────────
//  Holiday Designers — Express Server
//  Security + SEO + Performance hardened
// ─────────────────────────────────────────────
require('dotenv').config();

const express     = require('express');
const path        = require('path');
const cors        = require('cors');
const helmet      = require('helmet');
const compression = require('compression');
const rateLimit   = require('express-rate-limit');
const morgan      = require('morgan');

const feedbackRouter     = require('./routes/feedback');
const packagesRouter     = require('./routes/packages');
const testimonialsRouter = require('./routes/testimonials');
const inquiryRouter      = require('./routes/inquiry');

const app  = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';

// ── Logging ──────────────────────────────────
app.use(morgan(isProd ? 'combined' : 'dev'));

// ── Compression (gzip) ───────────────────────
app.use(compression());

// ── Security headers via Helmet ──────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc:     ["'self'"],
      scriptSrc:      ["'self'", "'unsafe-inline'"],   // inline scripts in HTML
      styleSrc:       ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc:        ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc:         ["'self'", "data:", "blob:", "https:"],
      connectSrc:     ["'self'"],
      frameSrc:       ["'none'"],
      objectSrc:      ["'none'"],
      upgradeInsecureRequests: isProd ? [] : null,
    },
  },
  crossOriginEmbedderPolicy: false,   // allow images from same origin freely
  hsts: isProd ? { maxAge: 31536000, includeSubDomains: true, preload: true } : false,
}));

// ── CORS ─────────────────────────────────────
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
  : ['http://localhost:3000', 'http://localhost:5000'];

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  credentials: false,
}));

// ── Body parsers ─────────────────────────────
app.use(express.json({ limit: '20kb' }));           // prevent large payload attacks
app.use(express.urlencoded({ extended: true, limit: '20kb' }));

// ── Rate limiting ─────────────────────────────
// General API limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

// Strict limiter for form submissions
const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,   // 1 hour
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions. Please try again in an hour.' },
});

app.use('/api/', apiLimiter);
app.use('/api/feedback', formLimiter);
app.use('/api/inquiry',  formLimiter);

// ── Static files with cache headers ──────────
app.use(express.static(path.join(__dirname, '../public'), {
  maxAge:  isProd ? '7d' : 0,
  etag:    true,
  setHeaders(res, filePath) {
    // Images: cache 30 days
    if (/\.(jpg|jpeg|png|webp|gif|svg|ico)$/i.test(filePath)) {
      res.setHeader('Cache-Control', isProd ? 'public, max-age=2592000' : 'no-cache');
    }
    // CSS/JS: cache 7 days
    if (/\.(css|js)$/i.test(filePath)) {
      res.setHeader('Cache-Control', isProd ? 'public, max-age=604800' : 'no-cache');
    }
    // Fonts: cache 1 year
    if (/\.(woff2?|ttf|otf|eot)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
  },
}));

// ── SEO: sitemap.xml ─────────────────────────
app.get('/sitemap.xml', (req, res) => {
  const base = process.env.SITE_URL || 'https://www.holidaydesigners.in';
  const today = new Date().toISOString().split('T')[0];
  res.header('Content-Type', 'application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${base}/#packages</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${base}/#about</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>${base}/#gallery</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${base}/#testimonials</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>${base}/#feedback</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.5</priority></url>
</urlset>`);
});

// ── SEO: robots.txt ───────────────────────────
app.get('/robots.txt', (req, res) => {
  const base = process.env.SITE_URL || 'https://www.holidaydesigners.in';
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${base}/sitemap.xml`);
});

// ── API Routes ────────────────────────────────
app.use('/api/feedback',     feedbackRouter);
app.use('/api/packages',     packagesRouter);
app.use('/api/testimonials', testimonialsRouter);
app.use('/api/inquiry',      inquiryRouter);

// ── Health check ──────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Holiday Designers API running 🌍', timestamp: new Date() });
});

// ── 404 handler for API ───────────────────────
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// ── SPA fallback ──────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ── Global error handler ──────────────────────
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  if (res.headersSent) return next(err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ── Start ─────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✦ Holiday Designers server → http://localhost:${PORT}`);
  console.log(`  Environment : ${isProd ? 'production' : 'development'}`);
  console.log(`  Sitemap     : http://localhost:${PORT}/sitemap.xml`);
  console.log(`  Robots      : http://localhost:${PORT}/robots.txt\n`);
});
