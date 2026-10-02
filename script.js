/* ═══════════════════════════════════════
   DANIEL VODJOGBE — Portfolio JS
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ────────────────────────────────
     THÈME clair / sombre
  ──────────────────────────────── */
  const body       = document.body;
  const themeBtn   = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('dv-theme');

  if (savedTheme === 'light') body.classList.add('light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      body.classList.toggle('light');
      localStorage.setItem('dv-theme', body.classList.contains('light') ? 'light' : 'dark');
    });
  }

  /* ────────────────────────────────
     MENU HAMBURGER MOBILE
  ──────────────────────────────── */
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Ferme le menu au clic sur un lien
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ────────────────────────────────
     CURSEUR PERSONNALISÉ (desktop)
  ──────────────────────────────── */
  const cursor     = document.querySelector('.cursor');
  const cursorRing = document.querySelector('.cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  if (cursor && cursorRing) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });
    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();
    document.querySelectorAll('a, button, .skill-tag, .project-item, .cert-thumb').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  /* ────────────────────────────────
     SMOOTH SCROLL
  ──────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ────────────────────────────────
     SCROLL REVEAL
  ──────────────────────────────── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('on'), i * 70);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal, .reveal-left').forEach(el => revealObs.observe(el));

  /* ────────────────────────────────
     TYPEWRITER
  ──────────────────────────────── */
  const typeTarget = document.getElementById('typewriter');
  if (typeTarget) {
    const texts = [
      'Réseaux & Télécommunications',
      'Cybersécurité & Pentest',
      'Administration Systèmes',
      'IoT & GSM embarqué',
      'Développement Applicatif',
    ];
    let ti = 0, ci = 0, deleting = false;
    function type() {
      const cur = texts[ti];
      typeTarget.textContent = deleting ? cur.slice(0, ci - 1) : cur.slice(0, ci + 1);
      if (!deleting) {
        ci++;
        if (ci === cur.length) { deleting = true; setTimeout(type, 1800); return; }
      } else {
        ci--;
        if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; }
      }
      setTimeout(type, deleting ? 38 : 66);
    }
    setTimeout(type, 900);
  }

  /* ────────────────────────────────
     NAV ACTIVE AU SCROLL
  ──────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 220) current = s.id; });
    navLinks.forEach(a => {
      a.style.color = (a.getAttribute('href') === '#' + current) ? 'var(--accent)' : '';
    });
  }, { passive: true });

  /* ────────────────────────────────
     COMPTEURS ANIMÉS
  ──────────────────────────────── */
  function animCount(el, target, suffix) {
    suffix = suffix || '';
    let start = null;
    (function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.floor(p * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  const statsEl = document.querySelector('.hero-stats-side');
  if (statsEl) {
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('[data-count]').forEach(el => {
          animCount(el, parseInt(el.dataset.count), el.dataset.suffix);
        });
      }
    }, { threshold: 0.5 }).observe(statsEl);
  }

  /* ────────────────────────────────
     FORMULAIRE CONTACT
  ──────────────────────────────── */
  const form   = document.getElementById('contact-form');
  const formOk = document.getElementById('form-ok');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nom   = document.getElementById('f-nom').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const sujet = document.getElementById('f-sujet').value.trim();
      const msg   = document.getElementById('f-msg').value.trim();
      if (!nom || !email || !msg) return;
      window.location.href = 'mailto:danielvodjogbe@gmail.com'
        + '?subject=' + encodeURIComponent(sujet || 'Portfolio — Prise de contact')
        + '&body=' + encodeURIComponent('Nom : ' + nom + '\nEmail : ' + email + '\n\n' + msg);
      if (formOk) formOk.style.display = 'block';
      form.reset();
    });
  }

});

/* ────────────────────────────────
   LIGHTBOX CERTIFICAT (global)
──────────────────────────────── */
function openCert(img) {
  var lb = document.getElementById('cert-lightbox');
  var li = document.getElementById('cert-lightbox-img');
  if (!lb || !li) return;
  li.src = img.src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCert() {
  var lb = document.getElementById('cert-lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeCert(); });