/**
 * Tom Hulme - Investor website
 * Main JavaScript: scroll reveals, emphasis animations, mobile menu
 */

(function () {
  'use strict';

  // ===== Scroll Reveal (IntersectionObserver) =====
  function initReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything
      elements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== Emphasis text scroll reveal =====
  function initEmReveal() {
    var emElements = document.querySelectorAll('.em');
    if (!emElements.length) return;

    if (!('IntersectionObserver' in window)) {
      emElements.forEach(function (el) {
        el.classList.add('show');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Stagger the reveal slightly based on position in paragraph
            var parent = entry.target.closest('.StatementParagraph, .MissionParagraph');
            if (parent) {
              var siblings = parent.querySelectorAll('.em');
              var index = Array.prototype.indexOf.call(siblings, entry.target);
              setTimeout(function () {
                entry.target.classList.add('show');
              }, index * 120);
            } else {
              entry.target.classList.add('show');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5, rootMargin: '0px 0px -20px 0px' }
    );

    emElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== Mobile Menu =====
  function initMobileMenu() {
    var toggle = document.getElementById('menuToggle');
    var menuArea = document.getElementById('menuArea');
    var overlay = document.getElementById('menuOverlay');
    var close = document.getElementById('menuClose');

    if (!toggle || !menuArea) return;

    function openMenu() {
      menuArea.classList.add('shown');
      document.documentElement.style.overflow = 'hidden';
    }

    function closeMenu() {
      menuArea.classList.remove('shown');
      document.documentElement.style.overflow = '';
    }

    toggle.addEventListener('click', openMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);
    if (close) close.addEventListener('click', closeMenu);

    // Close on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuArea.classList.contains('shown')) {
        closeMenu();
      }
    });
  }

  // ===== Nav button hover effects =====
  function initHoverEffects() {
    var buttons = document.querySelectorAll('.nav-btn, .visit-btn, .social-link');
    buttons.forEach(function (btn) {
      btn.addEventListener('mouseenter', function () {
        btn.classList.add('_hover');
      });
      btn.addEventListener('mouseleave', function () {
        btn.classList.remove('_hover');
      });
    });
  }

  // ===== Header background on scroll =====
  function initHeaderScroll() {
    var header = document.getElementById('headArea');
    if (!header) return;

    var scrolled = false;
    function onScroll() {
      var isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        scrolled = isScrolled;
        header.style.borderBottom = scrolled ? '1px solid #1a1a1a' : 'none';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ===== Init =====
  function init() {
    initReveal();
    initEmReveal();
    initMobileMenu();
    initHoverEffects();
    initHeaderScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
