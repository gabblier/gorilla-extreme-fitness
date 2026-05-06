/* ============================================================
   GORILLA EXTREME FITNESS — script.js
   Nav scroll · Mobile menu · Scroll reveal · Hero parallax
============================================================ */

'use strict';

(function () {

  /* ===========================
     NAV SCROLL EFFECT
  =========================== */
  const nav = document.getElementById('nav');

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on init in case page is already scrolled

  /* ===========================
     MOBILE MENU
  =========================== */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Move focus inside
    mobileClose.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ===========================
     SCROLL REVEAL
     IntersectionObserver: fade-in + slide-up
  =========================== */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -32px 0px'
    });

    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ===========================
     SMOOTH SCROLL
     Polyfill anchor clicks for older iOS WebKit
  =========================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY;
      var navH = nav ? nav.offsetHeight : 0;

      window.scrollTo({
        top: top - navH,
        behavior: 'smooth'
      });
    });
  });

  /* ===========================
     HERO PARALLAX
     Subtle bg translation on scroll — only within hero viewport
  =========================== */
  var heroBg = document.querySelector('.hero-bg');

  if (heroBg) {
    var heroH = 0;

    function updateHeroH() {
      heroH = window.innerHeight;
    }

    function onHeroScroll() {
      var scrolled = window.scrollY;
      if (scrolled >= heroH) return;
      // Move background up at 25% of scroll speed for depth
      heroBg.style.transform = 'scale(1.05) translateY(' + (scrolled * 0.25) + 'px)';
    }

    updateHeroH();
    window.addEventListener('resize', updateHeroH, { passive: true });
    window.addEventListener('scroll', onHeroScroll, { passive: true });
  }

  /* ===========================
     FORM — Basic feedback
  =========================== */
  var form = document.querySelector('.contact-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      // If Formspree ID hasn't been replaced, block and warn
      var action = form.getAttribute('action') || '';
      if (action.includes('REPLACE_ME')) {
        e.preventDefault();
        alert('Form is not yet configured. Replace the Formspree ID in index.html before going live.');
        return;
      }

      var btn = form.querySelector('[type="submit"]');
      if (btn) {
        btn.textContent = 'SENDING…';
        btn.disabled = true;
      }
    });
  }

})();
