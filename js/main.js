/**
 * js/main.js
 * Core ES6+ application logic for Zeiad Soliman's portfolio.
 * Modularized into clean initialization functions with zero external dependencies.
 */
(function () {
  'use strict';

  /* ========================================================================
     CONFIGURATION & DATA
     ======================================================================== */
  const STORAGE_KEYS = {
    theme: 'zs-theme',
    lang: 'zs-lang',
    testimonials: 'zs-testimonials'
  };

  /**
   * Certificates data array — edit titles or URLs here to update the Certificates grid.
   */
  const CERTIFICATES = [
    {
      id: 1,
      titleKey: 'certificates.items.0',
      url: 'https://drive.google.com/file/d/1AKuGFTHnD94116js8mtFdg_o5bBFhdNK/view?usp=drivesdk'
    },
    {
      id: 2,
      titleKey: 'certificates.items.1',
      url: 'https://drive.google.com/file/d/13YdTRA9TrOn0-dKJjp9a3vgZqg1CSkSB/view?usp=drivesdk'
    },
    {
      id: 3,
      titleKey: 'certificates.items.2',
      url: 'https://drive.google.com/file/d/1ZwkifzXWVN6eXnyNuzjH6Biq7vGYVNsv/view?usp=drivesdk'
    },
    {
      id: 4,
      titleKey: 'certificates.items.3',
      url: 'https://drive.google.com/file/d/1ZTct6X0iIe3AaHBx0S-ZXN9bdz-6HoUw/view?usp=drivesdk'
    },
    {
      id: 5,
      titleKey: 'certificates.items.4',
      url: 'https://drive.google.com/file/d/1UZKxbXmxAEER4wQtnP0e_l1KgD_Fme7q/view?usp=drivesdk'
    },
    {
      id: 6,
      titleKey: 'certificates.items.5',
      url: 'https://drive.google.com/file/d/1j6W9byZBHush8a1TKaz4-X95Wk9kUVEe/view?usp=drivesdk'
    }
  ];

  const state = {
    lang: 'en',
    theme: 'dark',
    reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isTouch:
      (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) ||
      ('ontouchstart' in window && navigator.maxTouchPoints > 0),
    cvObjectUrl: null,
    customCvName: null
  };

  /* ========================================================================
     HELPERS
     ======================================================================== */
  function t(key) {
    return window.PortfolioI18n.getTranslation(state.lang, key);
  }

  function showToast(message, isError = false) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = isError ? 'toast toast--error' : 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      window.setTimeout(() => toast.remove(), 260);
    }, 4200);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  /* ========================================================================
     1. PRELOADER
     ======================================================================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hide = () => {
      preloader.classList.add('is-hidden');
    };

    if (document.readyState === 'complete') {
      window.setTimeout(hide, 220);
    } else {
      window.addEventListener('load', () => window.setTimeout(hide, 260), { once: true });
      window.setTimeout(hide, 1800);
    }
  }

  /* ========================================================================
     2. THEME & LANGUAGE CONTROLLERS
     ======================================================================== */
  let particleSystem = null;
  let typewriterController = null;
  let carouselController = null;

  function applyTheme(theme, persist = false) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'dark' ? '#0B132B' : '#EEEEEE');
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      } catch (e) {
        /* Storage unavailable */
      }
    }

    if (particleSystem) {
      particleSystem.refreshTheme();
    }
  }

  function initTheme() {
    let initial = 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'light' || saved === 'dark') {
        initial = saved;
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        initial = 'light';
      }
    } catch (e) {
      /* Fallback to dark */
    }

    applyTheme(initial, false);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  function applyLanguage(lang, persist = false) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    window.PortfolioI18n.applyTranslations(state.lang);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      } catch (e) {
        /* Storage unavailable */
      }
    }

    renderCertificates();
    updateCvStatusText();

    if (typewriterController) {
      typewriterController.reset();
    }
    if (carouselController) {
      carouselController.render();
    }
  }

  function initLanguage() {
    let initial = 'en';
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === 'ar' || saved === 'en') {
        initial = saved;
      }
    } catch (e) {
      /* Fallback to en */
    }

    applyLanguage(initial, false);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(state.lang === 'en' ? 'ar' : 'en', true);
      });
    }
  }

  /* ========================================================================
     3. STICKY HEADER, SCROLL PROGRESS, BACK TO TOP & SCROLL-SPY
     ======================================================================== */
  function initScrollFeatures() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const parallaxEls = document.querySelectorAll('[data-parallax]');

    const navItems = document.querySelectorAll('[data-nav]');
    const setActiveNav = (id) => {
      navItems.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
      });
    };

    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = pct.toFixed(2) + '%';
      }
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollY > 420);
      }

      if (!state.reducedMotion && window.innerWidth >= 1024 && scrollY < window.innerHeight * 1.2) {
        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.getAttribute('data-parallax')) || 0;
          el.style.transform = `translate3d(0, ${(scrollY * factor).toFixed(1)}px, 0)`;
        });
      }

      if (scrollY < 80) {
        setActiveNav('home');
      } else if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveNav('contact');
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: state.reducedMotion ? 'auto' : 'smooth'
        });
      });
    }

    // Scroll-Spy with IntersectionObserver
    const sections = document.querySelectorAll('main section[id]');

    if ('IntersectionObserver' in window && sections.length > 0) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.getAttribute('id'));
            }
          });
        },
        {
          rootMargin: '-35% 0px -55% 0px',
          threshold: 0
        }
      );

      sections.forEach((sec) => {
        if (sec.getAttribute('id') !== 'cv') {
          spyObserver.observe(sec);
        }
      });
    }
  }

  /* ========================================================================
     4. MOBILE DRAWER MENU
     ======================================================================== */
  function initMobileDrawer() {
    const hamburger = document.getElementById('hamburger-btn');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const closeBtn = document.getElementById('drawer-close');
    const drawerLinks = document.querySelectorAll('.drawer-link, .mobile-drawer__footer a');

    if (!hamburger || !drawer || !backdrop) return;

    const setOpen = (isOpen) => {
      drawer.classList.toggle('is-open', isOpen);
      backdrop.classList.toggle('is-open', isOpen);
      hamburger.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('drawer-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));

      if (isOpen && closeBtn) {
        closeBtn.focus();
      } else if (!isOpen) {
        hamburger.focus();
      }
    };

    hamburger.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => setOpen(false));
    }

    backdrop.addEventListener('click', () => setOpen(false));

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* ========================================================================
     5. INTERACTIVE PARTICLE NETWORK CANVAS
     ======================================================================== */
  function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas || state.reducedMotion) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let particles = [];
    let animId = null;
    let isPaused = document.hidden;

    const mouse = { x: null, y: null, radius: 130 };
    let palette = { dot: 'rgba(91, 192, 190, 0.65)', line: 'rgba(91, 192, 190, 0.16)' };

    const refreshTheme = () => {
      if (state.theme === 'light') {
        palette = {
          dot: 'rgba(22, 125, 141, 0.55)',
          line: 'rgba(22, 125, 141, 0.16)'
        };
      } else {
        palette = {
          dot: 'rgba(91, 192, 190, 0.65)',
          line: 'rgba(91, 192, 190, 0.16)'
        };
      }
    };

    const getParticleCount = () => {
      if (window.innerWidth < 480) return 26;
      if (window.innerWidth < 1024) return 44;
      return 68;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount();
      particles = [];
      for (let i = 0; i < targetCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: Math.random() * 2 + 1.2
        });
      }
    };

    const draw = () => {
      if (isPaused) return;
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 105 : 135;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (!state.isTouch && mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouse.radius * mouse.radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (mouse.radius - dist) / mouse.radius;
            p.x += (dx / dist) * force * 1.4;
            p.y += (dy / dist) * force * 1.4;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = palette.dot;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = palette.line;
            ctx.lineWidth = (1 - dist / maxDist) * 1.2;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    refreshTheme();
    resize();
    if (!isPaused) {
      animId = window.requestAnimationFrame(draw);
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    });

    if (!state.isTouch) {
      window.addEventListener(
        'mousemove',
        (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
        },
        { passive: true }
      );
      window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
      });
    }

    document.addEventListener('visibilitychange', () => {
      isPaused = document.hidden;
      if (isPaused && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      } else if (!isPaused && !animId) {
        animId = window.requestAnimationFrame(draw);
      }
    });

    return { refreshTheme };
  }

  /* ========================================================================
     6. SCROLL REVEAL, COUNTERS & SKILL PROGRESS BARS
     ======================================================================== */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const counterEls = document.querySelectorAll('[data-counter]');
    const progressEls = document.querySelectorAll('[data-progress]');

    if (state.reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      counterEls.forEach((el) => {
        el.textContent = (el.getAttribute('data-counter') || '0') + (el.getAttribute('data-suffix') || '');
      });
      progressEls.forEach((el) => {
        el.style.width = (el.getAttribute('data-progress') || '0') + '%';
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
          window.setTimeout(() => {
            entry.target.classList.add('is-revealed');
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-counter') || '0', 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1100;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));

    const progressObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const pct = entry.target.getAttribute('data-progress') || '0';
          entry.target.style.width = pct + '%';
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    progressEls.forEach((el) => progressObserver.observe(el));
  }

  /* ========================================================================
     7. SKILLS FILTER TABS
     ======================================================================== */
  function initSkillTabs() {
    const tabBtns = document.querySelectorAll('[data-skill-tab]');
    const panels = document.querySelectorAll('[data-skill-group]');
    const grid = document.getElementById('skills-grid');

    if (!tabBtns.length || !panels.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-skill-tab');

        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        panels.forEach((panel) => {
          const group = panel.getAttribute('data-skill-group');
          const visible = filter === 'all' || group === filter;
          panel.classList.toggle('is-hidden', !visible);
        });

        if (grid) {
          grid.classList.toggle('is-single', filter !== 'all');
        }
      });
    });
  }

  /* ========================================================================
     8. MOUSE ANIMATIONS (Custom Cursor, 3D Tilt, Magnetic, Card Spotlight)
     ======================================================================== */
  function initMouseEffects() {
    if (state.isTouch || state.reducedMotion) return;

    // A) Custom Cursor
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    if (dot && ring) {
      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let started = false;

      const tickCursor = () => {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        window.requestAnimationFrame(tickCursor);
      };

      window.addEventListener(
        'mousemove',
        (e) => {
          targetX = e.clientX;
          targetY = e.clientY;
          if (!started) {
            started = true;
            ringX = targetX;
            ringY = targetY;
            document.body.classList.add('has-custom-cursor');
            window.requestAnimationFrame(tickCursor);
          }
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        document.body.classList.remove('has-custom-cursor');
        started = false;
      });

      const hoverSelector = 'a, button, input, textarea, label, [data-tilt], .glass-card';
      document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverSelector)) {
          ring.classList.add('is-hovering');
        }
      });
      document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverSelector) && !(e.relatedTarget && e.relatedTarget.closest(hoverSelector))) {
          ring.classList.remove('is-hovering');
        }
      });
    }

    // B) Card Spotlight
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener(
        'mousemove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', e.clientX - rect.left + 'px');
          card.style.setProperty('--mouse-y', e.clientY - rect.top + 'px');
        },
        { passive: true }
      );
    });

    // C) 3D Tilt on Project & Service Cards
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const maxTilt = card.classList.contains('project-card') ? 4.5 : 7;
        const rotateX = (-y * maxTilt).toFixed(2);
        const rotateY = (x * maxTilt).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // D) Magnetic Effect on Main Buttons
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ========================================================================
     9. HERO TYPEWRITER EFFECT
     ======================================================================== */
  function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return null;

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timerId = null;

    const getRoles = () => {
      const roles = t('hero.roles');
      return Array.isArray(roles) && roles.length ? roles : ['AI Engineer'];
    };

    const tick = () => {
      const roles = getRoles();
      const current = roles[roleIndex % roles.length];

      if (state.reducedMotion) {
        el.textContent = current;
        return;
      }

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
      } else {
        charIndex = Math.min(current.length, charIndex + 1);
      }

      el.textContent = current.slice(0, charIndex);

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === current.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 380;
      }

      timerId = window.setTimeout(tick, delay);
    };

    const reset = () => {
      if (timerId) window.clearTimeout(timerId);
      roleIndex = 0;
      charIndex = 0;
      isDeleting = false;
      tick();
    };

    reset();
    return { reset };
  }

  /* ========================================================================
     10. DYNAMIC CERTIFICATES RENDERER
     ======================================================================== */
  function renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    if (!grid) return;

    grid.textContent = '';

    const viewLabel = t('certificates.viewBtn') || 'View Certificate';
    const subLabel = t('certificates.subtitle') || 'Verified Credential';

    CERTIFICATES.forEach((cert, idx) => {
      const card = document.createElement('article');
      card.className = 'cert-card glass-card is-revealed';
      card.setAttribute('data-spotlight', '');

      const top = document.createElement('div');
      top.className = 'cert-card__top';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'cert-card__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path></svg>';

      const num = document.createElement('span');
      num.className = 'cert-card__num';
      num.textContent = `#0${idx + 1}`;

      top.appendChild(iconWrap);
      top.appendChild(num);

      const title = document.createElement('h3');
      title.className = 'cert-card__title';
      title.textContent = t(cert.titleKey) || `Certificate ${cert.id}`;

      const sub = document.createElement('p');
      sub.className = 'cert-card__sub';
      sub.textContent = subLabel;

      const link = document.createElement('a');
      link.href = cert.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn btn--outline btn--sm';
      link.textContent = viewLabel;

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(sub);
      card.appendChild(link);
      grid.appendChild(card);

      if (!state.isTouch && !state.reducedMotion) {
        card.addEventListener(
          'mousemove',
          (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', e.clientX - rect.left + 'px');
            card.style.setProperty('--mouse-y', e.clientY - rect.top + 'px');
          },
          { passive: true }
        );
      }
    });
  }

  /* ========================================================================
     11. TESTIMONIALS CAROUSEL & FEEDBACK FORM (XSS-SAFE via textContent)
     ======================================================================== */
  function loadSavedTestimonials() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.testimonials);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveTestimonials(list) {
    try {
      localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(list));
    } catch (e) {
      /* Storage unavailable */
    }
  }

  function initTestimonialsCarousel() {
    const carousel = document.getElementById('testimonial-carousel');
    const track = document.getElementById('carousel-track');
    const dotsWrap = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const viewport = document.getElementById('carousel-viewport');
    const controlsWrap = carousel ? carousel.querySelector('.carousel__controls') : null;

    if (!carousel || !track || !dotsWrap) return null;

    let currentIndex = 0;
    let autoplayId = null;

    const getAllTestimonials = () => loadSavedTestimonials();

    const updatePosition = () => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      const offset = isRtl ? currentIndex * 100 : -currentIndex * 100;
      track.style.transform = `translate3d(${offset}%, 0, 0)`;

      const dots = dotsWrap.querySelectorAll('.carousel__dot');
      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const goTo = (index) => {
      const total = getAllTestimonials().length;
      if (total === 0) return;
      currentIndex = ((index % total) + total) % total;
      updatePosition();
    };

    const stopAutoplay = () => {
      if (autoplayId) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    };

    const startAutoplay = () => {
      if (state.reducedMotion || getAllTestimonials().length <= 1) return;
      stopAutoplay();
      autoplayId = window.setInterval(() => {
        goTo(currentIndex + 1);
      }, 5000);
    };

    const render = () => {
      const items = getAllTestimonials();
      if (currentIndex >= items.length) currentIndex = 0;

      track.textContent = '';
      dotsWrap.textContent = '';

      if (items.length === 0) {
        carousel.hidden = true;
        stopAutoplay();
        return;
      }

      carousel.hidden = false;
      if (controlsWrap) {
        controlsWrap.hidden = items.length <= 1;
      }

      items.forEach((item, idx) => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';

        const card = document.createElement('article');
        card.className = 'testimonial-card';

        const stars = document.createElement('div');
        stars.className = 'testimonial-card__stars';
        const rating = Math.max(1, Math.min(5, Number(item.rating) || 5));
        stars.setAttribute('aria-label', `${rating} / 5`);
        stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);

        const quote = document.createElement('p');
        quote.className = 'testimonial-card__quote';
        const msgText =
          item.message || (state.lang === 'ar' ? item.messageAr : item.messageEn) || '';
        quote.textContent = `"${msgText}"`;

        const author = document.createElement('div');
        author.className = 'testimonial-card__author';

        const displayName =
          item.name || (state.lang === 'ar' ? item.nameAr : item.nameEn) || 'Guest';
        const displayMeta =
          item.metaEn || item.metaAr
            ? state.lang === 'ar'
              ? item.metaAr
              : item.metaEn
            : t('testimonials.visitorMeta') || 'Portfolio Visitor';

        const avatar = document.createElement('div');
        avatar.className = 'testimonial-card__avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = displayName.trim().charAt(0).toUpperCase() || 'Z';

        const info = document.createElement('div');
        const nameEl = document.createElement('h4');
        nameEl.className = 'testimonial-card__name';
        nameEl.textContent = displayName;

        const metaEl = document.createElement('span');
        metaEl.className = 'testimonial-card__meta';
        metaEl.textContent = displayMeta;

        info.appendChild(nameEl);
        info.appendChild(metaEl);
        author.appendChild(avatar);
        author.appendChild(info);

        card.appendChild(stars);
        card.appendChild(quote);
        card.appendChild(author);
        slide.appendChild(card);
        track.appendChild(slide);

        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = idx === currentIndex ? 'carousel__dot is-active' : 'carousel__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', String(idx === currentIndex));
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => goTo(idx));
        dotsWrap.appendChild(dot);
      });

      updatePosition();
      if (items.length > 1) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', startAutoplay);

    // Touch swipe support
    if (viewport) {
      let touchStartX = 0;
      let touchEndX = 0;

      viewport.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
          stopAutoplay();
        },
        { passive: true }
      );

      viewport.addEventListener(
        'touchend',
        (e) => {
          touchEndX = e.changedTouches[0].clientX;
          const deltaX = touchEndX - touchStartX;
          const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
          if (Math.abs(deltaX) > 40) {
            if (isRtl) {
              goTo(deltaX > 0 ? currentIndex + 1 : currentIndex - 1);
            } else {
              goTo(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
            }
          }
          startAutoplay();
        },
        { passive: true }
      );
    }

    render();
    startAutoplay();

    return { render, goTo };
  }

  function initStarRating() {
    const group = document.getElementById('star-rating');
    const hiddenInput = document.getElementById('fb-rating');
    if (!group || !hiddenInput) return { reset: () => {} };

    const stars = group.querySelectorAll('.star-btn');

    const setRating = (val) => {
      const rating = Math.max(1, Math.min(5, Number(val) || 5));
      hiddenInput.value = String(rating);
      stars.forEach((btn) => {
        const starVal = Number(btn.getAttribute('data-rating'));
        btn.classList.toggle('is-active', starVal <= rating);
        btn.setAttribute('aria-checked', String(starVal === rating));
      });
    };

    stars.forEach((btn) => {
      btn.addEventListener('click', () => {
        setRating(btn.getAttribute('data-rating'));
      });
    });

    return {
      reset: () => setRating(5)
    };
  }

  /* ========================================================================
     12. FORM VALIDATION (FEEDBACK & CONTACT FORMS)
     ======================================================================== */
  function validateField(input, errorEl, type) {
    const val = input.value.trim();
    let errorMsg = '';

    if (type === 'name' && !val) {
      errorMsg = t('form.errors.nameRequired');
    } else if (type === 'email') {
      if (!val) {
        errorMsg = t('form.errors.emailRequired');
      } else if (!isValidEmail(val)) {
        errorMsg = t('form.errors.emailInvalid');
      }
    } else if (type === 'message') {
      if (!val) {
        errorMsg = t('form.errors.messageRequired');
      } else if (val.length < 10) {
        errorMsg = t('form.errors.messageMin');
      }
    }

    if (errorEl) errorEl.textContent = errorMsg;
    input.classList.toggle('is-invalid', Boolean(errorMsg));
    return !errorMsg;
  }

  function initForms(starController) {
    // A) Feedback Form
    const fbForm = document.getElementById('feedback-form');
    if (fbForm) {
      const nameInput = document.getElementById('fb-name');
      const emailInput = document.getElementById('fb-email');
      const msgInput = document.getElementById('fb-message');
      const ratingInput = document.getElementById('fb-rating');

      const nameErr = document.getElementById('fb-name-error');
      const emailErr = document.getElementById('fb-email-error');
      const msgErr = document.getElementById('fb-message-error');

      nameInput.addEventListener('input', () => validateField(nameInput, nameErr, 'name'));
      emailInput.addEventListener('input', () => validateField(emailInput, emailErr, 'email'));
      msgInput.addEventListener('input', () => validateField(msgInput, msgErr, 'message'));

      fbForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const validName = validateField(nameInput, nameErr, 'name');
        const validEmail = validateField(emailInput, emailErr, 'email');
        const validMsg = validateField(msgInput, msgErr, 'message');

        if (!validName || !validEmail || !validMsg) return;

        const visitorName = nameInput.value.trim();
        const newEntry = {
          id: 'user-' + Date.now(),
          name: visitorName,
          rating: Number(ratingInput.value) || 5,
          message: msgInput.value.trim()
        };

        // Persist locally; to forward to Formspree/EmailJS/API, add fetch() here.
        const existing = loadSavedTestimonials();
        existing.unshift(newEntry);
        saveTestimonials(existing);

        if (carouselController) {
          carouselController.render();
          carouselController.goTo(0);
        }

        const successTemplate =
          t('testimonials.successToast') ||
          'Thank you {name}! Your feedback has been sent successfully.';
        showToast(successTemplate.replace('{name}', visitorName));

        fbForm.reset();
        starController.reset();
        [nameErr, emailErr, msgErr].forEach((el) => {
          if (el) el.textContent = '';
        });
        [nameInput, emailInput, msgInput].forEach((el) => el.classList.remove('is-invalid'));
      });
    }

    // B) Contact Form
    const ctForm = document.getElementById('contact-form');
    if (ctForm) {
      const nameInput = document.getElementById('ct-name');
      const emailInput = document.getElementById('ct-email');
      const msgInput = document.getElementById('ct-message');

      const nameErr = document.getElementById('ct-name-error');
      const emailErr = document.getElementById('ct-email-error');
      const msgErr = document.getElementById('ct-message-error');

      nameInput.addEventListener('input', () => validateField(nameInput, nameErr, 'name'));
      emailInput.addEventListener('input', () => validateField(emailInput, emailErr, 'email'));
      msgInput.addEventListener('input', () => validateField(msgInput, msgErr, 'message'));

      ctForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const validName = validateField(nameInput, nameErr, 'name');
        const validEmail = validateField(emailInput, emailErr, 'email');
        const validMsg = validateField(msgInput, msgErr, 'message');

        if (!validName || !validEmail || !validMsg) return;

        const senderName = nameInput.value.trim();
        const successTemplate =
          t('contact.successToast') || 'Thank you {name}! Your message has been sent successfully.';
        showToast(successTemplate.replace('{name}', senderName));

        ctForm.reset();
        [nameErr, emailErr, msgErr].forEach((el) => {
          if (el) el.textContent = '';
        });
        [nameInput, emailInput, msgInput].forEach((el) => el.classList.remove('is-invalid'));
      });
    }
  }

  /* ========================================================================
     13. CV UPLOAD / PREVIEW HANDLER
     ======================================================================== */
  function updateCvStatusText() {
    const statusEl = document.getElementById('cv-file-status');
    if (!statusEl) return;

    if (state.customCvName) {
      const tpl = t('cv.customStatus') || 'Previewing local file: {filename}';
      statusEl.textContent = tpl.replace('{filename}', state.customCvName);
    } else {
      statusEl.textContent = t('cv.defaultStatus') || 'Using default: assets/cv/Zeiad_Ahmed_Soliman CV.pdf';
    }
  }

  function initCvUploader() {
    const fileInput = document.getElementById('cv-file-input');
    const cvLinks = document.querySelectorAll('.js-download-cv');
    if (!fileInput || !cvLinks.length) return;

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;

      const allowedExt = /\.(pdf|doc|docx)$/i;
      if (!allowedExt.test(file.name)) {
        showToast(t('cv.invalidFile') || 'Please select a valid .pdf, .doc, or .docx file.', true);
        fileInput.value = '';
        return;
      }

      if (state.cvObjectUrl) {
        URL.revokeObjectURL(state.cvObjectUrl);
      }

      state.cvObjectUrl = URL.createObjectURL(file);
      state.customCvName = file.name;

      cvLinks.forEach((link) => {
        link.setAttribute('href', state.cvObjectUrl);
        link.setAttribute('download', file.name);
      });

      updateCvStatusText();
    });

    window.addEventListener('beforeunload', () => {
      if (state.cvObjectUrl) {
        URL.revokeObjectURL(state.cvObjectUrl);
      }
    });
  }

  /* ========================================================================
     BOOTSTRAP APPLICATION
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    particleSystem = initParticleCanvas();
    typewriterController = initTypewriter();
    carouselController = initTestimonialsCarousel();

    initTheme();
    initLanguage();
    initScrollFeatures();
    initMobileDrawer();
    initScrollAnimations();
    initSkillTabs();
    initMouseEffects();

    const starController = initStarRating();
    initForms(starController);
    initCvUploader();
  });
})();
