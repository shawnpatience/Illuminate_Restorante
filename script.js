/* ════════════════════════════════════════════
   Illuminaté Restorante — script.js
════════════════════════════════════════════ */

(() => {

  /* ── Navbar scroll ─────────────────────── */
  const navbar = document.getElementById('navbar');
  function updateNav() {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── Mobile menu ────────────────────────── */
  const toggle   = document.getElementById('nav-toggle');
  const navRight = document.getElementById('nav-right');

  toggle.addEventListener('click', () => {
    const open = navRight.classList.toggle('open');
    toggle.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navRight.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navRight.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── Smooth scroll ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 12;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    });
  });

  /* ── Scroll reveal ─────────────────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ── Menu tabs ──────────────────────────── */
  const tabs  = document.querySelectorAll('.tab');
  const panes = document.querySelectorAll('.menu-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panes.forEach(pane => {
        if (pane.id === `pane-${target}`) {
          pane.style.display = 'block';
          requestAnimationFrame(() => { pane.style.opacity = '1'; });
          pane.classList.add('active');
          // Re-observe new reveal elements
          pane.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObs.observe(el));
        } else {
          pane.classList.remove('active');
          pane.style.opacity = '0';
          setTimeout(() => {
            if (!pane.classList.contains('active')) pane.style.display = 'none';
          }, 400);
        }
      });
    });
  });

  /* ── Set date input min = today ─────────── */
  const dateInput = document.getElementById('b-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ── Booking form submission ─────────────── */
  const form    = document.getElementById('booking-form');
  const success = document.getElementById('booking-success');
  const successMsg = document.getElementById('success-msg');
  const resetBtn   = document.getElementById('reset-btn');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);

      const first  = d.get('first_name') || '';
      const last   = d.get('last_name')  || '';
      const date   = d.get('date')       || '';
      const time   = d.get('time')       || '';
      const guests = d.get('guests')     || '';

      // Format date nicely
      let dateStr = date;
      if (date) {
        const dt = new Date(date + 'T12:00:00');
        dateStr = dt.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' });
      }

      successMsg.textContent = `${first}, we're looking forward to seeing you on ${dateStr} at ${time} — table for ${guests}. A confirmation is on its way.`;

      form.classList.add('hidden');
      form.style.display = 'none';
      success.classList.remove('hidden');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = '';
      form.classList.remove('hidden');
      success.classList.add('hidden');

      // Reset date min
      if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
      }
    });
  }

})();
