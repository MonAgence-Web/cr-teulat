/* ============================================================
   CR TEULAT — Main JavaScript
   Animations, Nav, Interactions
   ============================================================ */

/* ── Intersection Observer Reveal ──────────────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ── Navigation Scroll Behavior ────────────────────────────── */
(function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Active Nav Link ────────────────────────────────────────── */
(function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ── Mobile Menu ────────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');
  if (!hamburger || !mobileMenu) return;

  let isOpen = false;

  const toggle = () => {
    isOpen = !isOpen;
    hamburger.classList.toggle('open', isOpen);
    mobileMenu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggle);

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (isOpen) toggle();
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) toggle();
  });
})();

/* ── Hero Video Autoplay ────────────────────────────────────── */
(function initHeroVideo() {
  const video = document.querySelector('.hero-video');
  if (!video || video.tagName !== 'VIDEO') return;
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.play().catch(() => {});
})();

/* ── Staggered Grid Reveals ─────────────────────────────────── */
(function initStaggeredReveals() {
  const staggerGroups = document.querySelectorAll('.services-grid, .atouts-grid, .gallery-grid, .equipe-grid, .engagements-grid, .zone-cities');

  staggerGroups.forEach(group => {
    const children = group.children;
    Array.from(children).forEach((child, i) => {
      child.classList.add('reveal');
      child.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        Array.from(entry.target.children).forEach(child => {
          child.classList.add('visible');
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  staggerGroups.forEach(g => observer.observe(g));
})();

/* ── FAQ Accordion ──────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(open => {
        open.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── Contact Form — Formspree ────────────────────────────────── */
(function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const rgpd = form.querySelector('#rgpd');
    if (!rgpd.checked) {
      rgpd.closest('.form-rgpd').style.outline = '1px solid var(--terracotta)';
      rgpd.closest('.form-rgpd').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--terracotta)';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });
    if (!valid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Envoi en cours…';
    submitBtn.disabled = true;

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      const success = form.querySelector('.form-success');

      if (response.ok) {
        window.location.href = 'merci.html';
      } else {
        const json = await response.json();
        const msg = json.errors ? json.errors.map(e => e.message).join(', ') : 'Erreur lors de l\'envoi.';
        success.textContent = '✗ ' + msg;
        success.style.borderColor = 'var(--terracotta)';
        success.style.color = 'var(--terracotta)';
        success.classList.add('visible');
      }
    } catch {
      alert('Une erreur réseau s\'est produite. Veuillez nous appeler directement au 07 88 23 08 79.');
    } finally {
      submitBtn.textContent = 'Envoyer ma demande';
      submitBtn.disabled = false;
    }
  });

  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
})();

/* ── Hero Parallax (CSS transform on scroll) ────────────────── */
(function initHeroParallax() {
  const heroVideo = document.querySelector('.hero-video-wrap');
  if (!heroVideo) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroVideo.style.transform = `translateY(${y * 0.3}px)`;
  }, { passive: true });
})();

/* ── Smooth number counter animation ────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const duration = 1800;
        let start = null;

        const step = ts => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = (eased * target).toFixed(decimals);
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ── Page Image Lazy Load ────────────────────────────────────── */
(function initLazyLoad() {
  if ('loading' in HTMLImageElement.prototype) return;

  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
})();

/* ── GSAP (if available) ─────────────────────────────────────── */
(function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero title character reveal
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    gsap.from(heroTitle, {
      y: 60,
      opacity: 0,
      duration: 1.4,
      ease: 'power3.out',
      delay: 0.2
    });
  }

  // Hero label + tagline + CTA
  gsap.from('.hero-label, .hero-tagline, .hero-cta', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    stagger: 0.15,
    delay: 0.6
  });

  // Section headings parallax
  gsap.utils.toArray('.section-header').forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'top 40%',
        scrub: 1
      },
      y: 30,
      opacity: 0
    });
  });
})();
