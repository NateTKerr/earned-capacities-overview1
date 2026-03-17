/* ============================================
   ECF Website — Main JS
   Scroll animations + Panel interactions
   ============================================ */

(function () {
  'use strict';

  // --- Scroll-triggered fade-up animations ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.fade-up').forEach((el) => {
    observer.observe(el);
  });

  // --- Capacity cards (Section 3) — click to flip ---
  document.querySelectorAll('.capacity-card').forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
    });
  });

  // --- Pathway cards accordion (Section 5) ---
  const pathwayCards = document.querySelectorAll('.pathway-card');
  pathwayCards.forEach((card) => {
    card.querySelector('.card-trigger').addEventListener('click', () => {
      const isOpen = card.classList.contains('is-open');
      pathwayCards.forEach((c) => c.classList.remove('is-open'));
      if (!isOpen) card.classList.add('is-open');
    });
  });

  // --- Cluster accordions within 5A ---
  document.querySelectorAll('.cluster-accordion').forEach((cluster) => {
    cluster.querySelector('.cluster-toggle').addEventListener('click', () => {
      cluster.classList.toggle('is-open');
    });
  });

  // --- Capacity accordions within 5A ---
  document.querySelectorAll('.capacity-accordion').forEach((cap) => {
    cap.querySelector('.capacity-toggle').addEventListener('click', () => {
      cap.classList.toggle('is-open');
    });
  });

  // --- Tabs within 5B ---
  document.querySelectorAll('.tab-nav').forEach((nav) => {
    const buttons = nav.querySelectorAll('.tab-btn');
    const container = nav.parentElement;
    const panels = container.querySelectorAll('.tab-panel');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        panels.forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        const target = container.querySelector(
          '#' + btn.getAttribute('data-tab')
        );
        if (target) target.classList.add('is-active');
      });
    });
  });

  // --- Smooth scroll for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
