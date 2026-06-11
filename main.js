/* ============================================================
   Hunar Ka Safar — Shared JS
   ============================================================ */
(function () {
  'use strict';

  /* ---- Nav: shadow on scroll + mobile toggle ---- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = nav.querySelector('.nav-toggle');
    if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('open'));

    nav.querySelectorAll('.nav-links a').forEach((a) =>
      a.addEventListener('click', () => nav.classList.remove('open'))
    );
  }

  /* ---- Scroll reveal via IntersectionObserver ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }
  }

  /* ---- Home lead-capture band -> assessment with params ---- */
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(leadForm);
      const params = new URLSearchParams();
      if (data.get('name')) params.set('name', data.get('name'));
      if (data.get('email')) params.set('email', data.get('email'));
      if (data.get('whatsapp')) params.set('whatsapp', data.get('whatsapp'));
      window.location.href = 'assessment.html?' + params.toString();
    });
  }

  /* ---- Generic contact / appointment forms: show success ---- */
  document.querySelectorAll('[data-success-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-success');
      if (note) note.classList.add('show');
      form.reset();
    });
  });

  /* ---- Footer year auto ---- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
