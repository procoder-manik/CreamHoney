/* ============================================
   CreamHoney — main.js
   Navbar, reveal, FAQ, countdown, GSAP parallax
   ============================================ */
'use strict';

/* ─── Helpers ──────────────────────────────────── */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── Navbar scroll behaviour ──────────────────── */
(function initNavbar() {
  const nav  = $('.navbar');
  const hbg  = $('.hamburger');
  const mob  = $('.mobile-menu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 48);
    updateBackToTop();
  }, { passive: true });

  hbg?.addEventListener('click', () => {
    const isOpen = hbg.classList.toggle('open');
    mob.classList.toggle('open', isOpen);
    hbg.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  $$('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      hbg.classList.remove('open');
      mob.classList.remove('open');
    });
  });
})();

/* ─── Scroll-reveal (IntersectionObserver) ─────── */
(function initReveal() {
  if (prefersReducedMotion()) return;

  const els = $$('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.remove('hidden');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(el => {
    el.classList.add('hidden');
    io.observe(el);
  });
})();

/* ─── FAQ accordion ────────────────────────────── */
(function initFAQ() {
  const items = $$('.faq-item');
  if (!items.length) return;

  // Sync aria-expanded with the open class already set in HTML
  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    const startsOpen = item.classList.contains('open');
    q.setAttribute('aria-expanded', startsOpen ? 'true' : 'false');

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all items
      items.forEach(i => {
        i.classList.remove('open');
        const btn = i.querySelector('.faq-q');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      // Open the clicked one if it was closed
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ─── Countdown timer ───────────────────────────── */
(function initCountdown() {
  const timerEls = {
    h: $('#timer-h'),
    m: $('#timer-m'),
    s: $('#timer-s'),
  };
  if (!timerEls.h) return;

  // Target: midnight tonight
  function getTarget() {
    const t = new Date();
    t.setHours(23, 59, 59, 0);
    return t;
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = Date.now();
    const end  = getTarget().getTime();
    let   diff = Math.max(0, Math.floor((end - now) / 1000));

    const h = Math.floor(diff / 3600);   diff %= 3600;
    const m = Math.floor(diff / 60);     diff %= 60;
    const s = diff;

    timerEls.h.textContent = pad(h);
    timerEls.m.textContent = pad(m);
    timerEls.s.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

/* ─── Counter animation ─────────────────────────── */
(function initCounters() {
  if (prefersReducedMotion()) return;

  const counters = $$('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur    = 1800;
      const start  = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / dur, 1);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const val = target * eased;
        el.textContent = Number.isInteger(target)
          ? Math.floor(val) + suffix
          : val.toFixed(1) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
})();

/* ─── GSAP: Hero parallax + scene entrance ──────── */
(function initGSAP() {
  if (typeof gsap === 'undefined') return;
  if (prefersReducedMotion()) return;

  // Register ScrollTrigger if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero entrance sequence
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge',    { y: 24, opacity: 0, duration: 0.7, delay: 0.2 })
    .from('.hero-headline', { y: 40, opacity: 0, duration: 0.85, stagger: 0.1 }, '-=0.4')
    .from('.hero-sub',      { y: 24, opacity: 0, duration: 0.7 }, '-=0.6')
    .from('.hero-actions',  { y: 24, opacity: 0, duration: 0.6 }, '-=0.5')
    .from('.hero-trust',    { y: 16, opacity: 0, duration: 0.5 }, '-=0.4');

  // Hero background parallax
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.to('.hero-bg img', {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }
})();

/* ─── Smooth scroll for hash links ─────────────── */
(function initSmoothScroll() {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });
})();

/* ─── Back to top ───────────────────────────────── */
function updateBackToTop() {
  const btn = $('.back-to-top');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}

$('.back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
});

/* ─── Newsletter form ───────────────────────────── */
(function initNewsletter() {
  const form = $('#newsletter-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('.nl-input');
    const btn   = form.querySelector('[type="submit"]');
    if (!input?.value.trim()) return;

    // Fixed: apostrophe inside single quotes caused a JS syntax error
    btn.textContent = `You're In! \u{1F366}`;
    btn.disabled    = true;
    input.value     = '';

    setTimeout(() => {
      btn.textContent = 'Claim My Offer';
      btn.disabled    = false;
    }, 4000);
  });
})();

/* ─── Flavor card tilt (subtle) ─────────────────── */
(function initCardTilt() {
  if (prefersReducedMotion()) return;

  $$('.flavor-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-10px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
