/* ═══════════════════════════════════════════
   Holiday Designers — Frontend App (app.js)
   All data fetched from /api/* endpoints
═══════════════════════════════════════════ */

const API = {
  packages:     '/api/packages',
  testimonials: '/api/testimonials',
  feedback:     '/api/feedback',
  inquiry:      '/api/inquiry',
};

/* ── Helpers ── */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showToast(msg, duration = 3500) {
  let toast = document.getElementById('_toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = '_toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ─────────────────────────────
   NAVBAR
───────────────────────────── */
const navbar    = $('#navbar');
const hamburger = $('#hamburger');
const navLinks  = $('#navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNavLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Smooth scroll for all anchor links
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href.length <= 1) return;
  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
  }
});

function updateActiveNavLink() {
  const sections = $$('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  $$('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ─────────────────────────────
   WHATSAPP — dynamic links
   (pulled from API health to get number, or use fallback)
───────────────────────────── */
const WA_NUMBER = '911234567890';   // fallback; override if backend exposes it

function setWhatsAppLinks(number) {
  const url = `https://wa.me/${number}`;
  ['#navWhatsApp','#heroWhatsApp','#feedbackWhatsApp','#galleryWhatsApp','#footerWhatsApp','#floatWa'].forEach(sel => {
    const el = $(sel);
    if (el) { el.href = url; el.target = '_blank'; }
  });
}
setWhatsAppLinks(WA_NUMBER);

/* ─────────────────────────────
   PACKAGES
───────────────────────────── */
let allPackages = [];
let activeCategory = '';

async function loadPackages() {
  try {
    const res  = await fetch(API.packages);
    const json = await res.json();
    allPackages = json.data;
    renderPackages(allPackages);
  } catch (err) {
    console.error('Failed to load packages:', err);
    $('#packagesGrid').innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">Could not load packages. Please refresh.</p>';
  }
}

function renderPackages(list) {
  const grid = $('#packagesGrid');
  if (!list.length) {
    grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:40px 0;">No packages found in this category.</p>';
    return;
  }
  grid.innerHTML = list.map(pkg => `
    <div class="package-card reveal ${pkg.featured ? 'featured' : ''}" data-id="${pkg.id}">
      <div class="pkg-image" style="background:${pkg.gradient}">
        <div class="pkg-overlay"></div>
        <div class="pkg-dest-icon">${pkg.emoji}</div>
        <span class="pkg-badge">${pkg.badge}</span>
      </div>
      <div class="pkg-body">
        <div class="pkg-meta">
          <span>${pkg.nights ? pkg.nights + "N / " : ""}${pkg.days}D</span><span>•</span><span>${pkg.location}</span>
        </div>
        <h3 class="pkg-title">${pkg.title}</h3>
        <p class="pkg-desc">${pkg.description}</p>
        <div class="pkg-features">
          ${pkg.features.map(f => `<span>${f}</span>`).join('')}
        </div>
        <div class="pkg-footer">
          <button class="pkg-btn pkg-enquire-btn" data-pkg-id="${pkg.id}" data-pkg-name="${pkg.title}">Enquire Now</button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-run reveal observer on new cards
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  // Enquire button clicks via delegation
  grid.querySelectorAll('.pkg-enquire-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openInquiryModal(btn.dataset.pkgId, btn.dataset.pkgName);
    });
  });
}

// Filter buttons
$$('#pkgFilters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#pkgFilters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    const filtered = activeCategory
      ? allPackages.filter(p => p.category === activeCategory)
      : allPackages;
    renderPackages(filtered);
  });
});

/* ─────────────────────────────
   TESTIMONIALS
───────────────────────────── */
let currentSlide = 0;
let autoSlideTimer;

async function loadTestimonials() {
  try {
    const res  = await fetch(API.testimonials);
    const json = await res.json();
    renderTestimonials(json.data);
  } catch (err) {
    console.error('Failed to load testimonials:', err);
  }
}

function renderTestimonials(list) {
  const track = $('#testimonialsTrack');
  track.innerHTML = list.map(t => `
    <div class="testimonial-card reveal">
      <div class="t-stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
      <p class="t-text">"${t.text}"</p>
      <div class="t-author">
        <div class="t-avatar">${t.initials}</div>
        <div>
          <strong>${t.name}</strong>
          <span>${t.location} • ${t.trip}</span>
        </div>
      </div>
    </div>
  `).join('');

  track.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  buildDots(list.length);
  startAutoSlide();
}

function getVisibleCount() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function buildDots(total) {
  const dotsEl = $('#tDots');
  const slides = Math.ceil(total / getVisibleCount());
  dotsEl.innerHTML = '';
  for (let i = 0; i < slides; i++) {
    const dot = document.createElement('div');
    dot.className = 't-dot' + (i === currentSlide ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  }
}

function goToSlide(idx) {
  const cards = $$('#testimonialsTrack .testimonial-card');
  if (!cards.length) return;
  const total = Math.ceil(cards.length / getVisibleCount());
  currentSlide = ((idx % total) + total) % total;
  const cardW = cards[0].offsetWidth + 24;
  $('#testimonialsTrack').style.transform = `translateX(-${currentSlide * getVisibleCount() * cardW}px)`;
  buildDots(cards.length);
}

$('#tPrev').addEventListener('click', () => goToSlide(currentSlide - 1));
$('#tNext').addEventListener('click', () => goToSlide(currentSlide + 1));

function startAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
}

$('#testimonialsTrack').addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
$('#testimonialsTrack').addEventListener('mouseleave', startAutoSlide);
window.addEventListener('resize', () => goToSlide(0));

/* ─────────────────────────────
   STAR RATING (Feedback form)
───────────────────────────── */
let feedbackRating = 5;

$$('#starRating span').forEach(star => {
  star.addEventListener('mouseover', () => {
    const val = +star.dataset.val;
    $$('#starRating span').forEach(s => s.classList.toggle('hover', +s.dataset.val <= val));
  });
  star.addEventListener('mouseleave', () => {
    $$('#starRating span').forEach(s => {
      s.classList.remove('hover');
      s.classList.toggle('active', +s.dataset.val <= feedbackRating);
    });
  });
  star.addEventListener('click', () => {
    feedbackRating = +star.dataset.val;
    $$('#starRating span').forEach(s => s.classList.toggle('active', +s.dataset.val <= feedbackRating));
  });
});

// Default: 5 stars pre-selected
$$('#starRating span').forEach(s => s.classList.add('active'));

/* ─────────────────────────────
   FEEDBACK FORM SUBMISSION
───────────────────────────── */
$('#feedbackForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form    = e.target;
  const name    = $('#fname').value.trim();
  const email   = $('#femail').value.trim();
  const message = $('#fmsg').value.trim();
  let valid = true;

  // Clear errors
  $$('.field-error').forEach(el => el.textContent = '');
  $$('.form-group input, .form-group textarea').forEach(el => el.classList.remove('invalid'));

  if (!name)    { showFieldError('err-name', 'Name is required'); $('#fname').classList.add('invalid'); valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('err-email', 'Valid email is required'); $('#femail').classList.add('invalid'); valid = false; }
  if (!message) { showFieldError('err-message', 'Message is required'); $('#fmsg').classList.add('invalid'); valid = false; }
  if (!valid) return;

  const btn = $('#submitBtn');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  const payload = {
    name,
    email,
    destination: $('#fdest').value.trim(),
    rating: feedbackRating,
    message
  };

  try {
    const res  = await fetch(API.feedback, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();

    if (json.success) {
      form.reset();
      feedbackRating = 5;
      $$('#starRating span').forEach(s => { s.classList.remove('active'); s.classList.toggle('active', +s.dataset.val <= 5); });
      $('#formSuccess').classList.add('visible');
      setTimeout(() => $('#formSuccess').classList.remove('visible'), 5000);
    } else {
      showFormError('formErrorMsg', json.message || 'Something went wrong.');
    }
  } catch (err) {
    showFormError('formErrorMsg', 'Network error. Please try again.');
  } finally {
    btn.textContent = 'Submit Feedback';
    btn.disabled = false;
  }
});

/* ─────────────────────────────
   INQUIRY MODAL
───────────────────────────── */
window.openInquiryModal = function(pkgId, pkgName) {
  $('#inquiryPkgId').value  = pkgId;
  $('#modalPkgName').textContent = `📦 ${pkgName}`;
  $('#modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  $('#iqDate').min = today;
};

$('#modalClose').addEventListener('click', closeModal);
$('#modalOverlay').addEventListener('click', (e) => {
  if (e.target === $('#modalOverlay')) closeModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
  $('#modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  $('#inquirySuccess').classList.remove('visible');
  $('#inquiryError').classList.remove('visible');
  $('#inquiryForm').reset();
}

$('#inquiryForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name  = $('#iqName').value.trim();
  const email = $('#iqEmail').value.trim();
  const phone = $('#iqPhone').value.trim();

  if (!name || !email || !phone) {
    showFormError('inquiryError', 'Please fill in all required fields.');
    return;
  }

  const btn = $('#inquirySubmitBtn');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  const payload = {
    name, email, phone,
    packageId:   $('#inquiryPkgId').value,
    packageName: $('#modalPkgName').textContent.replace('📦 ', ''),
    travelDate:  $('#iqDate').value,
    travelers:   $('#iqTravelers').value,
    message:     $('#iqMsg').value.trim()
  };

  try {
    const res  = await fetch(API.inquiry, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();

    if (json.success) {
      $('#inquirySuccess').classList.add('visible');
      $('#inquiryError').classList.remove('visible');
      setTimeout(closeModal, 3500);
    } else {
      showFormError('inquiryError', json.message || 'Something went wrong.');
    }
  } catch (err) {
    showFormError('inquiryError', 'Network error. Please try again.');
  } finally {
    btn.textContent = 'Send Inquiry';
    btn.disabled = false;
  }
});

/* ─────────────────────────────
   FORM HELPERS
───────────────────────────── */
function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function showFormError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 5000);
}

/* ─────────────────────────────
   SCROLL REVEAL
───────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

// Observe static elements on load
$$('.value-item, .about-grid, .feedback-wrap, .section-header, .gallery-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ─────────────────────────────
   INIT
───────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadPackages();
  loadTestimonials();
});

/* ─────────────────────────────
   GALLERY — Filter, Show-More, Lightbox
───────────────────────────── */
(function () {
  const INITIAL_SHOW = 12; // How many items visible before "Show More"
  const grid      = $('#galleryGrid');
  if (!grid) return;

  const allItems  = () => Array.from(grid.querySelectorAll('.gallery-item'));
  let   lightboxItems = []; // currently visible items for lightbox navigation
  let   lbIndex   = 0;

  /* ── Filter ── */
  $$('#galleryFilters .gal-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#galleryFilters .gal-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.gcat;
      applyFilter(cat);
    });
  });

  function applyFilter(cat) {
    allItems().forEach(item => {
      const match = !cat || item.dataset.gcat === cat;
      item.style.display = match ? '' : 'none';
      item.classList.remove('gal-hidden');
    });
    // Reset show-more state on filter change
    const btn = $('#galleryToggleBtn');
    if (btn) { btn.dataset.expanded = '0'; btn.textContent = 'Show More Photos'; }
    applyShowMore();
    buildLightboxList();
  }

  /* ── Show More / Less ── */
  function applyShowMore() {
    const visible = allItems().filter(i => i.style.display !== 'none');
    const btn     = $('#galleryToggleBtn');
    const wrap    = $('#galleryShowMore');
    if (visible.length <= INITIAL_SHOW) {
      if (wrap) wrap.classList.add('hidden');
      return;
    }
    if (wrap) wrap.classList.remove('hidden');
    const expanded = btn && btn.dataset.expanded === '1';
    visible.forEach((item, idx) => {
      if (idx >= INITIAL_SHOW && !expanded) item.classList.add('gal-hidden');
      else item.classList.remove('gal-hidden');
    });
  }

  const toggleBtn = $('#galleryToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.dataset.expanded === '1';
      toggleBtn.dataset.expanded = expanded ? '0' : '1';
      toggleBtn.textContent = expanded ? 'Show More Photos' : 'Show Fewer Photos';
      applyShowMore();
      buildLightboxList();
    });
  }

  /* ── Lightbox ── */
  const lightbox = $('#lightbox');
  const lbImg    = $('#lbImg');
  const lbCap    = $('#lbCaption');

  function buildLightboxList() {
    lightboxItems = allItems().filter(i =>
      i.style.display !== 'none' && !i.classList.contains('gal-hidden')
    );
  }

  function openLightbox(index) {
    lbIndex = index;
    showLbItem();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showLbItem() {
    const item  = lightboxItems[lbIndex];
    if (!item) return;
    const img   = item.querySelector('img');
    const label = item.dataset.label || '';
    lbImg.src   = img ? img.src : '';
    lbImg.alt   = label;
    if (lbCap) lbCap.textContent = label;
  }

  // Click on item opens lightbox
  allItems().forEach((item, idx) => {
    item.addEventListener('click', () => {
      buildLightboxList();
      const li = lightboxItems.indexOf(item);
      if (li >= 0) openLightbox(li);
    });
  });

  // Controls
  const lbClose = $('#lbClose');
  const lbPrev  = $('#lbPrev');
  const lbNext  = $('#lbNext');

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', () => { lbIndex = (lbIndex - 1 + lightboxItems.length) % lightboxItems.length; showLbItem(); });
  if (lbNext)  lbNext.addEventListener('click', () => { lbIndex = (lbIndex + 1) % lightboxItems.length; showLbItem(); });

  // Click outside image or Escape
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')  { lbIndex = (lbIndex - 1 + lightboxItems.length) % lightboxItems.length; showLbItem(); }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lightboxItems.length; showLbItem(); }
  });

  // Touch swipe on lightbox
  let tsX = 0;
  lightbox.addEventListener('touchstart', e => { tsX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend',   e => {
    const diff = tsX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      lbIndex = diff > 0
        ? (lbIndex + 1) % lightboxItems.length
        : (lbIndex - 1 + lightboxItems.length) % lightboxItems.length;
      showLbItem();
    }
  });

  // Init
  applyFilter('');
})();