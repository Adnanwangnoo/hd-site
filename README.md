# ✦ Holiday Designers — Full Stack Website

A complete travel agency website built with **Node.js + Express** (backend) and **Vanilla JS** (frontend).

---

## 📁 Project Structure

```
holiday-designers/
├── server/
│   ├── index.js                 ← Express server entry point
│   ├── routes/
│   │   ├── packages.js          ← GET /api/packages
│   │   ├── testimonials.js      ← GET /api/testimonials
│   │   ├── feedback.js          ← POST/GET /api/feedback
│   │   └── inquiry.js           ← POST/GET /api/inquiry
│   ├── data/
│   │   ├── packages.js          ← Package data
│   │   ├── testimonials.js      ← Testimonial data
│   │   └── feedbackStore.js     ← In-memory feedback store
│   └── utils/
│       └── mailer.js            ← Nodemailer email helper
├── public/
│   ├── index.html               ← Main HTML
│   ├── css/style.css            ← All styles
│   └── js/app.js                ← Frontend JS (fetches from API)
├── .env.example                 ← Copy to .env and fill in
├── package.json
└── README.md
```

---

## 🚀 Getting Started (VS Code)

### 1. Install Dependencies

Open the terminal in VS Code (`Ctrl+\`` or Terminal → New Terminal) and run:

```bash
npm install
```

### 2. Set Up Environment Variables

```bash
# Copy the example file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=3000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password     # Gmail App Password (not your main password)
EMAIL_TO=hello@holidaydesigners.com
WHATSAPP_NUMBER=911234567890     # Your number with country code, no +
```

> **Gmail App Password setup:**  
> Google Account → Security → 2-Step Verification → App Passwords → Generate

### 3. Run the Server

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

Open your browser at: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| GET    | `/api/health`        | Server health check                |
| GET    | `/api/packages`      | All packages                       |
| GET    | `/api/packages?category=domestic` | Filter by category   |
| GET    | `/api/packages/:id`  | Single package                     |
| GET    | `/api/testimonials`  | All testimonials                   |
| POST   | `/api/feedback`      | Submit feedback (sends admin email)|
| GET    | `/api/feedback`      | View all feedback (admin)          |
| POST   | `/api/inquiry`       | Submit booking inquiry             |
| GET    | `/api/inquiry`       | View all inquiries (admin)         |

### POST /api/feedback — Body

```json
{
  "name": "Rahul Kapoor",
  "email": "rahul@email.com",
  "destination": "Kerala",
  "rating": 5,
  "message": "Amazing trip!"
}
```

### POST /api/inquiry — Body

```json
{
  "name": "Priya Sharma",
  "email": "priya@email.com",
  "phone": "+91 98765 43210",
  "packageId": 2,
  "packageName": "God's Own Country Escape",
  "travelDate": "2025-12-20",
  "travelers": 2,
  "message": "Need a double room please"
}
```

---

## 🔧 Recommended VS Code Extensions

- **ESLint** — JavaScript linting
- **Prettier** — Code formatting
- **REST Client** — Test API endpoints directly in VS Code
- **Live Server** *(not needed — Express serves files)*
- **nodemon** is included in devDependencies

---

## 🔌 Upgrading to a Real Database

The feedback and inquiry data is stored in-memory (lost on restart).  
To persist data, replace `server/data/feedbackStore.js` with a DB driver:

**SQLite (lightweight, no setup):**
```bash
npm install better-sqlite3
```

**MongoDB:**
```bash
npm install mongoose
```

---

## 📱 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Packages loaded from API with category filter
- ✅ Booking inquiry modal with form validation
- ✅ Feedback form with star rating — posts to `/api/feedback`
- ✅ Email notifications via Nodemailer (Gmail)
- ✅ Auto-sliding testimonials carousel
- ✅ Masonry gallery with hover effects
- ✅ Scroll-reveal animations
- ✅ Active nav link highlight on scroll
- ✅ Floating WhatsApp button
- ✅ Rate limiting & security headers (helmet)
- ✅ `.env` based configuration

---

## 🎨 Customisation

| What to change       | Where                              |
|----------------------|------------------------------------|
| Packages / pricing   | `server/data/packages.js`          |
| Testimonials         | `server/data/testimonials.js`      |
| WhatsApp number      | `.env` → `WHATSAPP_NUMBER`         |
| Email address        | `.env` → `EMAIL_TO`                |
| Colours / fonts      | `public/css/style.css` → `:root`   |
| Hero text            | `public/index.html` → `.hero`      |

---

*Made with ❤ for Holiday Designers*
