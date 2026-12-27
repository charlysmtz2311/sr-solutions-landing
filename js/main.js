/**
 * SR Solutions — Landing Page Interactive Engine
 * Zero-dependency vanilla ES6+, mobile-first, accessible, prefers-reduced-motion safe.
 */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '524432467109';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.documentElement.classList.add('js-ready');

  /* ========================================================================
     1. Sticky Header State, Active Nav Link & Mobile Menu Drawer
     ======================================================================== */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const updateHeaderScrolled = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateHeaderScrolled, { passive: true });
  updateHeaderScrolled();

  const setMobileMenu = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileNav.hidden = !open;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960) setMobileMenu(false);
    });
  }

  // Highlight active navigation link on scroll
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (observedSections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.classList.remove('is-active'));
          const match = observedSections.find((item) => item.section === entry.target);
          if (match) match.link.classList.add('is-active');
        });
      },
      { rootMargin: '-32% 0px -58% 0px' }
    );
    observedSections.forEach(({ section }) => navObserver.observe(section));
  }

  /* ========================================================================
     2. Scroll Reading Progress Fallback (Native CSS scroll() used when supported)
     ======================================================================== */
  const progressBar = document.getElementById('scroll-progress');
  if (
    progressBar &&
    !CSS.supports('animation-timeline', 'scroll()') &&
    !prefersReducedMotion.matches
  ) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  /* ========================================================================
     3. Smooth Scroll Reveal (IntersectionObserver)
     ======================================================================== */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ========================================================================
     4. Hero Tech Nodes & Circuit Network Canvas (Lightweight & Battery-Safe)
     ======================================================================== */
  const canvas = document.getElementById('hero-network-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const heroSection = document.getElementById('inicio');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let rafId = null;
    let isHeroVisible = true;

    const initNodes = () => {
      const count = width < 640 ? 22 : width < 1024 ? 34 : 46;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: idx % 5 === 0 ? 2.7 : 1.7,
        isGold: idx % 4 === 0,
      }));
    };

    const resizeCanvas = () => {
      if (!heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(300, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      drawFrame(false);
    };

    const drawFrame = (advance = true) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 115 : 155;

      // Update positions
      if (advance) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      // Draw connecting circuit lines
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.24;
            ctx.strokeStyle =
              a.isGold || b.isGold
                ? `rgba(245, 166, 35, ${alpha * 0.9})`
                : `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        if (n.isGold) {
          ctx.fillStyle = 'rgba(255, 184, 28, 0.85)';
          ctx.shadowColor = 'rgba(245, 166, 35, 0.7)';
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const tick = () => {
      if (!isHeroVisible || document.hidden || prefersReducedMotion.matches) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion.matches || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if ('IntersectionObserver' in window && heroSection) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0]?.isIntersecting ?? true;
          if (isHeroVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      heroObs.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isHeroVisible) startLoop();
    });

    prefersReducedMotion.addEventListener?.('change', () => {
      if (prefersReducedMotion.matches && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        drawFrame(false);
      } else {
        startLoop();
      }
    });

    startLoop();
  }

  /* ========================================================================
     5. Hero Interactive Preview Switcher
     ======================================================================== */
  const heroPreviews = {
    flujo: {
      src: 'assets/redes/1797518515067.jpg',
      alt: 'Tu web conectada a WhatsApp y Kommo CRM para captar prospectos en automático',
      caption: '1. Sitio web → 2. WhatsApp → 3. Kommo CRM sin captura manual',
    },
    cotizador: {
      src: 'assets/redes/1797518506867.jpg',
      alt: 'Cotizador Digital vs Excel Manual — presupuestos y PDF en segundos desde el celular',
      caption: 'Cotizaciones en segundos con PDF y total automático desde el celular',
    },
    dashboard: {
      src: 'assets/redes/1797518503332.jpg',
      alt: 'Dashboards y reportes ejecutivos en tiempo real en Looker Studio',
      caption: 'Tableros ejecutivos en tiempo real: ventas, operación e indicadores clave',
    },
  };

  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  const heroShowcaseImg = document.getElementById('hero-showcase-img');
  const heroShowcaseCaption = document.getElementById('hero-showcase-caption');

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.heroTab;
      const item = heroPreviews[key];
      if (!item || !heroShowcaseImg || !heroShowcaseCaption) return;

      heroTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      heroShowcaseImg.style.opacity = '0.35';
      window.setTimeout(() => {
        heroShowcaseImg.src = item.src;
        heroShowcaseImg.alt = item.alt;
        heroShowcaseCaption.textContent = item.caption;
        heroShowcaseImg.style.opacity = '1';
      }, 120);
    });
  });

  /* ========================================================================
     6. Problema vs. Solución Interactive Toggle
     ======================================================================== */
  const compareButtons = document.querySelectorAll('[data-compare]');
  const panelAntes = document.getElementById('panel-antes');
  const panelDespues = document.getElementById('panel-despues');

  const switchCompare = (mode) => {
    const isAntes = mode === 'antes';
    compareButtons.forEach((btn) => {
      const active = btn.dataset.compare === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (panelAntes && panelDespues) {
      panelAntes.hidden = !isAntes;
      panelAntes.classList.toggle('is-active', isAntes);
      panelDespues.hidden = isAntes;
      panelDespues.classList.toggle('is-active', !isAntes);
    }
  };

  compareButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchCompare(btn.dataset.compare));
  });

  document.querySelectorAll('[data-compare-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.compareJump;
      switchCompare(target);
      document.getElementById(`tab-${target}`)?.focus();
    });
  });

  /* ========================================================================
     7. Service & Portfolio Filters + Quote Prefill
     ======================================================================== */
  const bindFilterGroup = (chipSelector, cardSelector, chipAttr, cardAttr) => {
    const chips = document.querySelectorAll(chipSelector);
    const cards = document.querySelectorAll(cardSelector);
    if (!chips.length || !cards.length) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset[chipAttr];
        chips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset[cardAttr] === filter;
          card.hidden = !match;
        });
      });
    });
  };

  bindFilterGroup('[data-service-filter]', '.service-card', 'serviceFilter', 'serviceCategory');
  bindFilterGroup('[data-case-filter]', '.case-card', 'caseFilter', 'caseCategory');

  // Prefill service into Mini-Cotizador and scroll smoothly
  const servicioSelect = document.getElementById('q-servicio');
  const nombreInput = document.getElementById('q-nombre');

  document.querySelectorAll('[data-prefill-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.prefillService;
      if (servicioSelect && value) {
        servicioSelect.value = value;
        servicioSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      document.getElementById('cotizar')?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      });
      window.setTimeout(() => nombreInput?.focus(), 420);
    });
  });

  /* ========================================================================
     8. Native <dialog> Video Showcase & Image Lightbox (with Invokers Fallback)
     ======================================================================== */
  const videoModal = document.getElementById('video-modal');
  const showcaseVideo = document.getElementById('showcase-video');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');

  const supportsInvokerCommands = 'commandForElement' in HTMLButtonElement.prototype;

  // Fallback for browsers without native Invoker Commands (commandfor / command)
  if (!supportsInvokerCommands) {
    document.querySelectorAll('[commandfor][command]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('commandfor'));
        const cmd = btn.getAttribute('command');
        if (!target || !(target instanceof HTMLDialogElement)) return;
        if (cmd === 'show-modal' && !target.open) target.showModal();
        if (cmd === 'close' && target.open) target.close();
      });
    });
  }

  // Light-dismiss on backdrop click & pause video on dialog close
  [videoModal, lightboxModal].forEach((dialog) => {
    if (!dialog) return;
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  const videoModalKicker = document.getElementById('video-modal-kicker');
  const videoModalTitle = document.getElementById('video-modal-title');
  const videoModalWa = document.getElementById('video-modal-wa');
  const featuredPreview = document.getElementById('featured-video-preview');
  const featuredTrigger = document.getElementById('featured-video-trigger');
  const featuredCta = document.getElementById('featured-video-cta');
  const featuredLabel = document.getElementById('featured-video-label');
  const reelCards = document.querySelectorAll('[data-reel-item]');

  if (videoModal && showcaseVideo) {
    videoModal.addEventListener('close', () => {
      showcaseVideo.pause();
    });

    document.querySelectorAll('[data-open-video]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.dataset.videoSrc;
        const title = trigger.dataset.videoTitle;
        const kicker = trigger.dataset.videoKicker;

        if (src && showcaseVideo.getAttribute('src') !== src) {
          showcaseVideo.src = src;
          showcaseVideo.load();
        }
        if (kicker && videoModalKicker) videoModalKicker.textContent = kicker;
        if (title && videoModalTitle) videoModalTitle.textContent = title;
        if (title && videoModalWa) {
          const waMsg = `Hola SR Solutions, vi el video "${title}" y quiero agendar un diagnóstico gratuito para mi negocio.`;
          videoModalWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
        }

        // Sync active reel card & featured preview when clicked from playlist
        if (trigger.hasAttribute('data-reel-item') && src) {
          reelCards.forEach((c) => c.classList.toggle('is-active', c === trigger));
          if (featuredPreview) {
            featuredPreview.src = `${src}#t=1.2`;
          }
          [featuredTrigger, featuredCta].forEach((el) => {
            if (!el) return;
            el.dataset.videoSrc = src;
            if (title) el.dataset.videoTitle = title;
            if (kicker) el.dataset.videoKicker = kicker;
          });
          if (featuredLabel && title) {
            featuredLabel.textContent = `Ver con audio · ${title}`;
          }
        }

        window.setTimeout(() => {
          if (videoModal.open) {
            showcaseVideo.currentTime = 0;
            showcaseVideo.play().catch(() => {
              // Autoplay may be blocked; user can press native controls
            });
          }
        }, 90);
      });
    });
  }

  // Smooth muted ambient playback for inline showcase videos when visible (battery & reduced-motion safe)
  const ambientVideos = document.querySelectorAll('[data-ambient-video]');
  if (ambientVideos.length && !prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const videoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (!(vid instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting && !document.hidden) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    ambientVideos.forEach((vid) => videoObs.observe(vid));
  }

  // Image Lightbox triggers
  if (lightboxModal && lightboxImg && lightboxTitle) {
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lightboxImg.src = trigger.dataset.lightboxSrc || '';
        lightboxImg.alt = trigger.dataset.lightboxTitle || 'Vista detallada SR Solutions';
        lightboxTitle.textContent = trigger.dataset.lightboxTitle || 'Vista detallada';
        if (!lightboxModal.open) lightboxModal.showModal();
      });
    });
  }

  /* ========================================================================
     9. Mini-Cotizador Rápido: Accessible Post-Interaction Validation & WhatsApp
     ======================================================================== */
  const quoteForm = document.getElementById('mini-cotizador-form');
  const negocioInput = document.getElementById('q-negocio');
  const mensajeInput = document.getElementById('q-mensaje');
  const previewEl = document.getElementById('quote-preview-text');
  const copyBtn = document.getElementById('copy-quote-btn');
  const feedbackEl = document.getElementById('quote-feedback');

  const buildWhatsAppMessage = () => {
    const nombre = nombreInput?.value.trim() || '[Tu nombre]';
    const negocio = negocioInput?.value.trim() || '[Tu negocio o giro]';
    const servicio = servicioSelect?.value.trim() || '[Servicio de interés]';
    const mensaje = mensajeInput?.value.trim();

    const lines = [
      'Hola SR Solutions, solicito una cotización / diagnóstico gratuito:',
      `• Nombre: ${nombre}`,
      `• Negocio o giro: ${negocio}`,
      `• Solución de interés: ${servicio}`,
    ];
    if (mensaje) {
      lines.push(`• Detalles: ${mensaje}`);
    }
    lines.push('— Enviado desde la landing page de SR Solutions');
    return lines.join('\n');
  };

  const refreshQuotePreview = () => {
    if (!previewEl) return;
    previewEl.textContent = buildWhatsAppMessage();
  };

  if (quoteForm) {
    // Accessible ARIA synchronization for :user-invalid + fallback for older browsers
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error || '');
      if (!error) return;
      const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() || '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = `${labelText ? `${labelText}: ` : ''}${error.textContent.trim()}`;
      }, 350);
    };

    const syncFieldAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      let isInvalid = false;

      if (supportsUserInvalid) {
        isInvalid = el.matches(':user-invalid');
      } else {
        const state = dirtyState.get(el);
        const committed = state && state.hasInteracted && state.hasBlurred;
        isInvalid = Boolean(committed && !el.validity.valid);
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', Boolean(committed && el.validity.valid));
      }

      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    quoteForm.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    quoteForm.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        if (!el.matches?.('input, select, textarea')) return;
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(el, st);
        syncFieldAria(el, true);
      },
      true
    );

    quoteForm.addEventListener('input', (e) => {
      const el = e.target;
      if (el.matches?.('input, select, textarea')) {
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        dirtyState.set(el, st);
        syncFieldAria(el, false);
      }
      refreshQuotePreview();
    });

    quoteForm.addEventListener(
      'change',
      (e) => {
        const el = e.target;
        if (el.matches?.('input, select, textarea')) {
          const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
          st.hasInteracted = true;
          st.hasBlurred = true;
          dirtyState.set(el, st);
          syncFieldAria(el, true);
        }
        refreshQuotePreview();
      },
      true
    );

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = Array.from(quoteForm.querySelectorAll('input, select, textarea'));
      let firstInvalid = null;

      fields.forEach((el) => {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        if (!el.validity.valid) {
          if (!firstInvalid) firstInvalid = el;
          el.classList.add('user-invalid-fallback');
          el.setAttribute('aria-invalid', 'true');
          linkError(el, true);
          flagged.add(el);
        } else {
          el.classList.remove('user-invalid-fallback');
          syncFieldAria(el, false);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (feedbackEl) {
          feedbackEl.textContent = 'Completa los campos obligatorios marcados arriba para abrir WhatsApp.';
          feedbackEl.style.color = '#FCA5A5';
        }
        return;
      }

      const text = buildWhatsAppMessage();
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (feedbackEl) {
        feedbackEl.textContent = '¡Listo! Se abrió WhatsApp con tu resumen prellenado.';
        feedbackEl.style.color = '#34D399';
      }
    });

    copyBtn?.addEventListener('click', async () => {
      const text = buildWhatsAppMessage();
      try {
        await navigator.clipboard.writeText(text);
        if (feedbackEl) {
          feedbackEl.textContent = 'Resumen copiado al portapapeles. Puedes pegarlo directo en WhatsApp.';
          feedbackEl.style.color = '#34D399';
        }
      } catch {
        if (feedbackEl) {
          feedbackEl.textContent = 'Selecciona y copia el texto del recuadro de vista previa.';
          feedbackEl.style.color = '#F5A623';
        }
      }
    });

    refreshQuotePreview();
  }

  /* ========================================================================
     10. Graceful Fallback for Local Assets (Never Shows Broken Image Icons)
     ======================================================================== */
  const createFallbackSvg = (label) => {
    const safeLabel = (label || 'SR Solutions').slice(0, 46).replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="#081B33"/><circle cx="300" cy="240" r="88" fill="#0D2542" stroke="#F5A623" stroke-width="4"/><text x="300" y="255" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="56" font-weight="800">SR</text><text x="300" y="385" text-anchor="middle" fill="#F5A623" font-family="sans-serif" font-size="22" font-weight="700">SR Solutions</text><text x="300" y="425" text-anchor="middle" fill="#CBD5E1" font-family="sans-serif" font-size="16">${safeLabel}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      if (img.dataset.fallback) {
        img.src = img.dataset.fallback;
      } else {
        img.src = createFallbackSvg(img.alt);
        img.classList.add('is-fallback');
      }
    });
  });
})();
