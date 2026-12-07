(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const STAGE_ITEMS = DATA.stage || {};
  const WHATSAPP_INTENTS = DATA.whatsappIntents || {};
  const Modals = window.PortfolioModals || {};

  /* 0. Theme Switcher (Dark Obsidian Default + Daylight Mode) */
  const THEME_KEY = 'thedanilore-theme';
  const rootEl = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggles = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile')
  ].filter(Boolean);

  function applyTheme(theme) {
    const isLight = theme === 'light';
    if (isLight) {
      rootEl.setAttribute('data-theme', 'light');
    } else {
      rootEl.removeAttribute('data-theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#FFFFFF' : '#090D16');
    }
    themeToggles.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    });
  }

  applyTheme(rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  themeToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_e) {}
    });
  });

  /* 1. Hero Interactive Live Showcase (Delegated) */
  const stageTabsWrap = document.querySelector('.stage-tabs');
  if (stageTabsWrap) {
    const stageUrl = document.getElementById('stage-url');
    const stageCode = document.getElementById('stage-code');
    const stageStack = document.getElementById('stage-stack');
    const stageImg = document.getElementById('stage-img');
    const stageTitle = document.getElementById('stage-title');
    const stageDesc = document.getElementById('stage-desc');
    const stageDemoLink = document.getElementById('stage-demo-link');
    const stageDemoLabel = document.getElementById('stage-demo-label');
    const stageModalBtn = document.getElementById('stage-open-modal');
    const stageTabs = stageTabsWrap.querySelectorAll('.stage-tab');

    stageTabsWrap.addEventListener('click', (e) => {
      const tab = e.target.closest('.stage-tab');
      if (!tab) return;
      const item = STAGE_ITEMS[tab.getAttribute('data-stage')];
      if (!item) return;

      stageTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (stageUrl) stageUrl.textContent = item.url;
      stageCode.textContent = item.code;
      stageStack.textContent = item.stack;
      stageImg.src = item.img;
      stageImg.alt = item.alt;
      stageTitle.textContent = item.title;
      stageDesc.textContent = item.desc;
      stageDemoLink.href = item.demoUrl;
      stageDemoLabel.textContent = item.demoLabel;
      stageModalBtn.setAttribute('data-project-id', item.projectId);
    });
  }

  /* 2. Project Category Filters (Delegated) */
  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    const filterBtns = filterBar.querySelectorAll('.filter-btn');
    const featuredProject = document.querySelector('.project-featured');
    const projectCards = document.querySelectorAll('.project-card');

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (featuredProject) {
        const matchFeatured = filter === 'all' || featuredProject.getAttribute('data-category') === filter;
        featuredProject.classList.toggle('is-hidden', !matchFeatured);
      }
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  }

  /* 3. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menuClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (menuClose) menuClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.closest('.mobile-link')) closeDrawer();
    });
  }

  document.addEventListener('keydown', (e) => {
    // Mantiene el foco dentro del modal o menú abierto
    if (e.key === 'Tab') {
      const dialog = document.querySelector('.case-modal:not([hidden]), .mobile-drawer:not([hidden])');
      if (!dialog) return;
      const items = [...dialog.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const outside = !dialog.contains(document.activeElement);
      if (e.shiftKey && (outside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (outside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (Modals.closeProjectModal) Modals.closeProjectModal();
      if (Modals.closeCertModal) Modals.closeCertModal();
      closeDrawer();
    }
  });

  /* 4. Portrait Toggle (Real Photo vs 3D Brand Avatar) */
  const portraitSwitch = document.querySelector('.portrait-switch');
  const portraitImg = document.getElementById('portrait-img');
  if (portraitSwitch && portraitImg) {
    const portraitBtns = portraitSwitch.querySelectorAll('.portrait-btn');
    portraitSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.portrait-btn');
      if (!btn) return;
      const mode = btn.getAttribute('data-portrait');
      portraitBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      if (mode === 'avatar') {
        portraitImg.src = 'assets/images/profile/lorenzo-avatar-hero.png';
        portraitImg.alt = 'Avatar 3D de marca personal de Lorenzo Arteaga (TheDanilore)';
      } else {
        portraitImg.src = 'assets/images/profile/lorenzo-photo.jpg';
        portraitImg.alt = 'Retrato de Lorenzo Daniel Arteaga Gordillo';
      }
    });
  }

  /* 5. Dynamic WhatsApp Intent Selector (Delegated) */
  const intentGrid = document.querySelector('.intent-grid');
  const waLink = document.getElementById('wa-dynamic-link');
  const waLabel = document.getElementById('wa-dynamic-label');
  if (intentGrid && waLink && waLabel) {
    const intentBtns = intentGrid.querySelectorAll('.intent-btn');
    intentGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.intent-btn');
      if (!btn) return;
      const intent = WHATSAPP_INTENTS[btn.getAttribute('data-intent')];
      if (!intent) return;

      intentBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      waLabel.textContent = intent.label;
      waLink.href = `https://wa.me/51936081881?text=${encodeURIComponent(intent.msg)}`;
    });
  }

  /* 6. Contact Form Validation & Formspree Submission */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const submitBtn = document.getElementById('submit-btn');
    const submitBtnText = document.getElementById('submit-btn-text');
    const formStatus = document.getElementById('form-status');
    const fields = {
      name: { el: document.getElementById('name'), err: document.getElementById('error-name') },
      email: { el: document.getElementById('email'), err: document.getElementById('error-email') },
      subject: { el: document.getElementById('subject'), err: document.getElementById('error-subject') },
      message: { el: document.getElementById('message'), err: document.getElementById('error-message') }
    };

    function validateField(key) {
      const field = fields[key];
      if (!field || !field.el) return true;
      const val = field.el.value.trim();
      let msg = '';

      if (!val) {
        msg = 'Este campo es obligatorio.';
      } else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        msg = 'Ingresa un correo electrónico válido.';
      }

      field.el.classList.toggle('has-error', Boolean(msg));
      field.err.textContent = msg;
      return !msg;
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field || !field.el) return;
      field.el.addEventListener('blur', () => validateField(key));
      field.el.addEventListener('input', () => {
        if (field.el.classList.contains('has-error')) validateField(key);
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!Object.keys(fields).map(validateField).every(Boolean)) {
        const firstInvalid = Object.values(fields).find((f) => f.el.classList.contains('has-error'));
        if (firstInvalid) firstInvalid.el.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtnText.textContent = 'Enviando...';
      formStatus.hidden = true;
      formStatus.className = 'form-status';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          formStatus.textContent = 'Mensaje enviado correctamente. Te responderé pronto.';
          formStatus.classList.add('is-success');
          formStatus.hidden = false;
          contactForm.reset();
        } else {
          const payload = await response.json().catch(() => ({}));
          const detail = Array.isArray(payload.errors) ? payload.errors.map((err) => err.message).join(', ') : '';
          formStatus.textContent = detail || 'No se pudo enviar el mensaje. Por favor escríbeme directo por WhatsApp.';
          formStatus.classList.add('is-error');
          formStatus.hidden = false;
        }
      } catch (_err) {
        formStatus.textContent = 'Error de conexión al enviar. Verifica tu red o contáctame por WhatsApp.';
        formStatus.classList.add('is-error');
        formStatus.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtnText.textContent = 'Enviar mensaje';
      }
    });
  }

  /* 7. Active Navigation Highlight on Scroll */
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const observedSections = document.querySelectorAll('main section');
  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetHref = `#${entry.target.getAttribute('id')}`;
            navLinks.forEach((lnk) => lnk.classList.toggle('is-current', lnk.getAttribute('href') === targetHref));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }
})();
