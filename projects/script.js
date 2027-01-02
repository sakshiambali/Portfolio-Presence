/**
 * SAKSHI AMBALI — PORTFOLIO
 * script.js
 *
 * Features:
 *  1. Lucide icons initialisation
 *  2. Theme toggle (light / dark) with localStorage persistence
 *  3. Navbar: scroll shadow + active link highlighting (scroll spy)
 *  4. Mobile menu toggle
 *  5. Scroll reveal animations (IntersectionObserver)
 *  6. Certificate lightbox
 *  7. Contact form handling (Formspree)
 *  8. Back-to-top button
 */

'use strict';

/* ─────────────────────────────────────────────
   1. LUCIDE ICONS
   Called immediately (script is not deferred) and
   again on DOMContentLoaded to catch any late elements.
───────────────────────────────────────────── */
function initLucide() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Run immediately in case DOM is already ready
initLucide();

document.addEventListener('DOMContentLoaded', () => {
  // Run again to catch anything rendered after initial parse
  initLucide();

  initTheme();
  initMobileMenu();
  initScrollSpy();
  initNavbarScroll();
  initScrollReveal();
  initCertLightbox();
  initContactForm();
  initBackToTop();
});


/* ─────────────────────────────────────────────
   2. THEME TOGGLE
───────────────────────────────────────────── */
function initTheme() {
  const html        = document.documentElement;
  const toggle      = document.getElementById('theme-toggle');
  const STORAGE_KEY = 'sa-portfolio-theme';

  // Restore saved preference or use system preference
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    html.setAttribute('data-theme', saved);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    html.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEY, next);
  });
}


/* ─────────────────────────────────────────────
   3. NAVBAR SCROLL SHADOW
───────────────────────────────────────────── */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}


/* ─────────────────────────────────────────────
   4. MOBILE MENU TOGGLE
───────────────────────────────────────────── */
function initMobileMenu() {
  const toggle   = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}


/* ─────────────────────────────────────────────
   5. SCROLL SPY — Active nav link
───────────────────────────────────────────── */
function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!navLinks.length) return;

  const sectionIds = Array.from(navLinks).map(a => a.getAttribute('href').slice(1));
  const sections   = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(sec => observer.observe(sec));
}


/* ─────────────────────────────────────────────
   6. SCROLL REVEAL
   Elements with class "reveal" fade and slide in
   when they enter the viewport.
───────────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger children within the same parent
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.transitionDelay = delay + 'ms';
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
  );

  // Stagger sibling reveal elements inside grids/lists
  const groups = {};
  elements.forEach(el => {
    const parentKey = el.parentElement;
    if (!groups[parentKey]) groups[parentKey] = [];
    groups[parentKey].push(el);
  });

  Object.values(groups).forEach(group => {
    group.forEach((el, i) => {
      if (!el.dataset.delay) {
        el.dataset.delay = i * 80;
      }
    });
  });

  elements.forEach(el => observer.observe(el));
}


/* ─────────────────────────────────────────────
   7. CERTIFICATE LIGHTBOX
───────────────────────────────────────────── */
function initCertLightbox() {
  const lightbox      = document.getElementById('lightbox');
  const closeBtn      = document.getElementById('lightbox-close');
  const lightboxImg   = document.getElementById('lightbox-img');
  const lightboxName  = document.getElementById('lightbox-name');
  const lightboxIssuer = document.getElementById('lightbox-issuer');
  const certCards     = document.querySelectorAll('.cert-card');

  if (!lightbox || !certCards.length) return;

  function openLightbox(card) {
    const imgSrc = card.dataset.img;
    const name   = card.dataset.name   || 'Certificate';
    const issuer = card.dataset.issuer || '';

    lightboxImg.src        = imgSrc;
    lightboxImg.alt        = name;
    lightboxName.textContent   = name;
    lightboxIssuer.textContent = issuer;

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  certCards.forEach(card => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
}


/* ─────────────────────────────────────────────
   8. CONTACT FORM (Formspree)

   Formspree handles the submission server-side.
   This script:
   - Validates fields before submitting
   - Shows loading state on the button
   - Displays success or error message
   - Clears the form on success

   SETUP: Replace YOUR_FORMSPREE_ID in index.html
   with your actual Formspree form ID.
   See: https://formspree.io
───────────────────────────────────────────── */
function initContactForm() {
  const form       = document.getElementById('contact-form');
  const statusEl   = document.getElementById('form-status');
  const submitBtn  = form ? form.querySelector('.form-submit') : null;

  if (!form || !statusEl || !submitBtn) return;

  // Check if Formspree ID has been set
  const formAction = form.getAttribute('action') || '';
  const isConfigured = formAction.includes('formspree.io') &&
                       !formAction.includes('YOUR_FORMSPREE_ID');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous status
    statusEl.textContent = '';
    statusEl.className   = 'form-status';

    // Basic validation
    const name    = form.querySelector('[name="name"]').value.trim();
    const email   = form.querySelector('[name="email"]').value.trim();
    const subject = form.querySelector('[name="subject"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !subject || !message) {
      showStatus('error', 'Please fill in all fields before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showStatus('error', 'Please enter a valid email address.');
      return;
    }

    // If Formspree isn't configured yet, show a helpful message
    if (!isConfigured) {
      showStatus(
        'error',
        'Contact form not yet configured. Please set up Formspree — see README.md for instructions.'
      );
      return;
    }

    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
           fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" style="animation: spin 0.8s linear infinite">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Sending…
    `;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        showStatus('success', '✓ Message sent! I\'ll get back to you soon.');
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        const msg  = (data.errors && data.errors.map(err => err.message).join(', '))
                      || 'Something went wrong. Please try emailing directly.';
        showStatus('error', msg);
      }
    } catch {
      showStatus('error', 'Network error. Please try emailing sakshiambali68@gmail.com directly.');
    } finally {
      submitBtn.disabled   = false;
      submitBtn.innerHTML  = originalText;
      // Re-init Lucide for the restored icon
      if (window.lucide) window.lucide.createIcons();
    }
  });

  function showStatus(type, message) {
    statusEl.textContent = message;
    statusEl.className   = `form-status ${type}`;
  }
}

/* Add spin keyframe dynamically for loading spinner */
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);


/* ─────────────────────────────────────────────
   9. BACK TO TOP BUTTON
───────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
