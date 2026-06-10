/* ═══════════════════════════════════════════════════
   AYO OGUNDAIRO & CO. — Global Script (main.js)
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ─────────────────────────── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 2. HAMBURGER / MOBILE MENU ───────────────── */
  const ham  = document.getElementById('ham');
  const mob  = document.getElementById('mobMenu');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        mob.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 3. SMOOTH SCROLL ─────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── 4. SCROLL REVEAL ─────────────────────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach(el => revealObs.observe(el));

  /* ── 5. ACTIVE NAV LINK (section-based) ──────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');
  if (sections.length && navLinks.length) {
    const activeObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const match = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (match) match.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => activeObs.observe(s));
  }

  /* ── 6. MARK ACTIVE PAGE LINK (multi-page) ───── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-page], .sidebar-nav a[data-page]').forEach(link => {
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
      const parentLi = link.closest('li');
      if (parentLi) parentLi.classList.add('active');
    }
  });

  /* ── 7. ENQUIRY FORM ──────────────────────────── */
  const form = document.getElementById('enquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn     = this.querySelector('.f-btn');
      const success = document.getElementById('fSuccess');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        if (success) success.style.display = 'block';
        btn.textContent    = 'Enquiry Sent ✓';
        btn.style.background   = 'var(--forest-mid)';
        btn.style.borderColor  = 'var(--forest-mid)';
        this.querySelectorAll('input, select, textarea').forEach(f => f.disabled = true);
      }, 1100);
    });
  }

  /* ── 8. TICKER DUPLICATE (ensure seamless loop) ── */
  const track = document.getElementById('tickerTrack');
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }

  /* ── 9. STATS COUNTER ANIMATION ──────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur    = 1800;
        const start  = performance.now();
        const animate = (now) => {
          const elapsed = Math.min((now - start) / dur, 1);
          const eased   = 1 - Math.pow(1 - elapsed, 3);
          const val     = target * eased;
          el.textContent = (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
          if (elapsed < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        countObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countObs.observe(c));
  }

});
