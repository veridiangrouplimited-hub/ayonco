/* ═══════════════════════════════════════════════════
   AYO OGUNDAIRO & CO. — Global Script (main.js)
   ═══════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────────
   ⚠ PLACEHOLDER — FORM BACKEND ACCESS KEY
   The enquiry forms post to Web3Forms (https://web3forms.com),
   a free service that forwards submissions to your email.
   SETUP (5 minutes):
     1. Go to https://web3forms.com and enter info@ayoogundairoandco.com
     2. Copy the Access Key emailed to you
     3. Paste it below, replacing YOUR_WEB3FORMS_ACCESS_KEY_HERE
   Until then, forms show a friendly error with direct
   email / WhatsApp fallback links — no enquiry is lost silently.
   ────────────────────────────────────────────────────────────── */
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY_HERE';

const FIRM_EMAIL    = 'info@ayoogundairoandco.com';
const FIRM_WHATSAPP = '2348032387676'; /* +234 803 238 7676 */

document.addEventListener('DOMContentLoaded', () => {

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      const open = mob.classList.toggle('open');
      ham.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        mob.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 2b. MOBILE ACCORDIONS (Services, Explore) ── */
  document.querySelectorAll('.mob-svc-toggle').forEach(toggle => {
    const list = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!list) return;
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
  });

  /* ── 3. DESKTOP SERVICES DROPDOWN (touch + keyboard) ── */
  document.querySelectorAll('.nav-dropdown').forEach(drop => {
    const trigger = drop.querySelector('.nav-link');
    if (!trigger) return;
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    const setOpen = (open) => {
      drop.classList.toggle('open', open);
      trigger.setAttribute('aria-expanded', open);
    };
    /* On touch devices the first tap opens the menu; second tap follows the link */
    trigger.addEventListener('click', (e) => {
      const touchLike = window.matchMedia('(hover: none)').matches;
      if (touchLike && !drop.classList.contains('open')) {
        e.preventDefault();
        setOpen(true);
      }
    });
    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target)) setOpen(false);
    });
    drop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { setOpen(false); trigger.focus(); }
    });
  });

  /* ── 4. SMOOTH SCROLL (skip-link excluded for proper focus) ── */
  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  });
  const skip = document.querySelector('.skip-link');
  if (skip) {
    skip.addEventListener('click', () => {
      const main = document.querySelector(skip.getAttribute('href'));
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: false });
      }
    });
  }

  /* ── 5. SCROLL REVEAL ─────────────────────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach(el => revealObs.observe(el));

  /* ── 6. MARK ACTIVE PAGE LINK (multi-page) ───── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-page], .mob-link[data-page], .mob-svc-list a[data-page], .sidebar-nav a[data-page]').forEach(link => {
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
      const parentLi = link.closest('li');
      if (parentLi) parentLi.classList.add('active');
    }
  });

  /* ── 7. ENQUIRY FORMS (real submission via Web3Forms) ── */
  document.querySelectorAll('form[data-enquiry]').forEach(form => {
    const btn        = form.querySelector('.f-btn');
    const btnLabel   = btn ? btn.textContent.trim() : 'Send';
    const successBox = form.querySelector('.f-success');
    const errorBox   = form.querySelector('.f-error-box');

    /* inline validation helpers */
    const setFieldError = (field, msg) => {
      const group = field.closest('.f-group');
      if (!group) return;
      let err = group.querySelector('.f-field-error');
      if (msg) {
        if (!err) {
          err = document.createElement('div');
          err.className = 'f-field-error';
          group.appendChild(err);
        }
        err.textContent = msg;
        field.setAttribute('aria-invalid', 'true');
      } else {
        if (err) err.remove();
        field.removeAttribute('aria-invalid');
      }
    };

    const validateField = (field) => {
      const v = field.value.trim();
      if (field.hasAttribute('required') && !v) {
        setFieldError(field, 'This field is required.');
        return false;
      }
      if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        setFieldError(field, 'Please enter a valid email address.');
        return false;
      }
      setFieldError(field, null);
      return true;
    };

    form.querySelectorAll('input, select, textarea').forEach(f => {
      f.addEventListener('blur',  () => validateField(f));
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid')) validateField(f); });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (errorBox) errorBox.style.display = 'none';

      let firstInvalid = null;
      this.querySelectorAll('input, select, textarea').forEach(f => {
        if (!validateField(f) && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

      const data = Object.fromEntries(new FormData(this).entries());
      data.access_key = WEB3FORMS_ACCESS_KEY;
      data.subject    = this.dataset.subject || 'New website enquiry — Ayo Ogundairo & Co.';
      data.from_name  = 'Ayo Ogundairo & Co. Website';

      try {
        if (WEB3FORMS_ACCESS_KEY.indexOf('YOUR_') === 0) {
          throw new Error('Form backend not configured yet (placeholder access key).');
        }
        const res  = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.message || 'Submission failed');

        if (successBox) { successBox.style.display = 'block'; successBox.focus && successBox.focus(); }
        if (btn) { btn.textContent = 'Enquiry Sent ✓'; btn.classList.add('f-btn--sent'); }
        this.querySelectorAll('input, select, textarea').forEach(f => f.disabled = true);
      } catch (err) {
        if (btn) { btn.textContent = btnLabel; btn.disabled = false; }
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.innerHTML =
            'Sorry — your enquiry could not be sent automatically. ' +
            'Please email us directly at <a href="mailto:' + FIRM_EMAIL + '">' + FIRM_EMAIL + '</a> ' +
            'or <a href="https://wa.me/' + FIRM_WHATSAPP + '" target="_blank" rel="noopener">chat with us on WhatsApp</a>.';
        }
      }
    });
  });

  /* ── 8. TICKER DUPLICATE (ensure seamless loop) ── */
  const track = document.getElementById('tickerTrack');
  if (track && !track.dataset.duplicated) {
    track.innerHTML += track.innerHTML;
    track.dataset.duplicated = 'true';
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
        if (reducedMotion) {
          el.textContent = target + suffix;
          countObs.unobserve(el);
          return;
        }
        const dur   = 1800;
        const start = performance.now();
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

  /* ── 10. FLOATING WHATSAPP BUTTON (sitewide) ──── */
  if (!document.querySelector('.wa-float')) {
    const wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = 'https://wa.me/' + FIRM_WHATSAPP +
      '?text=' + encodeURIComponent('Hello Ayo Ogundairo & Co., I would like to make an enquiry.');
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Chat with us on WhatsApp');
    wa.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.126 1.535 5.856L.057 23.272a.75.75 0 0 0 .916.985l5.42-1.556A11.951 11.951 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.694-.539-5.212-1.473l-.374-.223-3.876 1.113 1.075-3.9-.244-.385A9.955 9.955 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>';
    document.body.appendChild(wa);
  }

  /* ── 10b. FAQ: question list + reveal panel ───── */
  const faqList  = document.querySelector('.faq-qlist');
  const faqPanel = document.querySelector('.faq-panel');
  if (faqList && faqPanel) {
    const questions = [...faqList.querySelectorAll('.faq-q')];
    const showAnswer = (btn) => {
      questions.forEach(q => q.classList.toggle('active', q === btn));
      faqPanel.innerHTML =
        '<div class="faq-panel-eyebrow">Question ' + btn.dataset.num + ' of ' + questions.length + '</div>' +
        '<h3>' + btn.dataset.q + '</h3>' +
        '<p>' + btn.dataset.a + '</p>';
    };
    questions.forEach(q => q.addEventListener('click', () => showAnswer(q)));
    if (questions.length) showAnswer(questions[0]);
  }

  /* ── 11. PROPERTY LISTINGS (listings.html) ────── */
  const grid = document.getElementById('listingsGrid');
  if (grid && Array.isArray(window.AOC_LISTINGS)) {
    const fLoc    = document.getElementById('filterLocation');
    const fType   = document.getElementById('filterType');
    const fStatus = document.getElementById('filterStatus');
    const count   = document.getElementById('listingsCount');

    /* populate location filter from data */
    if (fLoc) {
      [...new Set(window.AOC_LISTINGS.map(l => l.location))].sort().forEach(loc => {
        const o = document.createElement('option');
        o.value = o.textContent = loc;
        fLoc.appendChild(o);
      });
    }

    const naira = n => '₦' + Number(n).toLocaleString('en-NG');

    const render = () => {
      const loc    = fLoc    ? fLoc.value    : '';
      const type   = fType   ? fType.value   : '';
      const status = fStatus ? fStatus.value : '';
      const items  = window.AOC_LISTINGS.filter(l =>
        (!loc || l.location === loc) &&
        (!type || l.type === type) &&
        (!status || l.status === status)
      );
      if (count) count.textContent = items.length + ' propert' + (items.length === 1 ? 'y' : 'ies') + ' found';
      if (!items.length) {
        grid.innerHTML =
          '<div class="listings-empty">No properties match your filters right now. ' +
          '<a href="contact.html">Tell us what you are looking for</a> and we will source it for you.</div>';
        return;
      }
      grid.innerHTML = items.map(l => `
        <article class="listing-card rv vis">
          <div class="listing-media">
            <img src="${l.image}" alt="${l.title}" loading="lazy" width="900" height="600"/>
            <span class="listing-status listing-status--${l.status === 'For Sale' ? 'sale' : 'let'}">${l.status}</span>
          </div>
          <div class="listing-body">
            <div class="listing-loc">${l.location}</div>
            <h3>${l.title}</h3>
            <p>${l.summary}</p>
            <div class="listing-meta">
              <span>${l.beds ? l.beds + ' Bed' : l.type}</span>
              <span>${l.size}</span>
            </div>
            <div class="listing-foot">
              <span class="listing-price">${naira(l.price)}${l.status === 'To Let' ? '<small>/yr</small>' : ''}</span>
              <a class="listing-cta" href="contact.html">Enquire</a>
            </div>
          </div>
        </article>`).join('');
    };

    [fLoc, fType, fStatus].forEach(f => f && f.addEventListener('change', render));
    render();
  }

});
