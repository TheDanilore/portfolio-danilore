(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const PROJECTS_DATA = DATA.projects || {};
  const CERTIFICATES_DATA = DATA.certificates || {};

  /* Case Study Modal Elements */
  const caseModal = document.getElementById('case-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalCode = document.getElementById('modal-code');
  const modalTitle = document.getElementById('modal-title');
  const modalGallery = document.getElementById('modal-gallery');
  const modalMainImg = document.getElementById('modal-main-img');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');

  /* Certificate Modal Elements */
  const certModal = document.getElementById('cert-modal');
  const certBackdrop = document.getElementById('cert-modal-backdrop');
  const certClose = document.getElementById('cert-modal-close');
  const certTitle = document.getElementById('cert-modal-title');
  const certMeta = document.getElementById('cert-modal-meta');
  const certVariants = document.getElementById('cert-modal-variants');
  const certImg = document.getElementById('cert-modal-img');
  const certDesc = document.getElementById('cert-modal-desc');
  const certActions = document.getElementById('cert-modal-actions');

  const BLANK_IMG = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  let lastProjectTrigger = null;
  let lastCertTrigger = null;
  let activeImages = [];
  let activeCertItems = [];

  function fillTextList(container, items) {
    const frag = document.createDocumentFragment();
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      frag.appendChild(li);
    });
    container.textContent = '';
    container.appendChild(frag);
  }

  function createLinkBtn(href, label, className, download) {
    const a = document.createElement('a');
    a.href = href;
    a.className = className;
    a.textContent = label;
    if (download) {
      a.setAttribute('download', '');
    } else {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !caseModal) return;

    lastProjectTrigger = triggerEl || document.activeElement;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    fillTextList(modalHighlights, data.highlights);
    fillTextList(modalTags, data.tags);

    activeImages = data.images || [];
    modalThumbs.textContent = '';

    if (activeImages.length > 0) {
      modalGallery.hidden = false;
      modalMainImg.src = activeImages[0].src;
      modalMainImg.alt = activeImages[0].alt;

      if (activeImages.length > 1) {
        const frag = document.createDocumentFragment();
        activeImages.forEach((imgObj, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = idx === 0 ? 'modal-thumb is-active' : 'modal-thumb';
          btn.setAttribute('data-thumb-idx', String(idx));
          btn.setAttribute('aria-label', `Ver captura ${idx + 1}: ${imgObj.alt}`);

          const imgEl = document.createElement('img');
          imgEl.src = imgObj.src;
          imgEl.alt = imgObj.alt;
          imgEl.loading = 'lazy';
          imgEl.decoding = 'async';
          btn.appendChild(imgEl);
          frag.appendChild(btn);
        });
        modalThumbs.appendChild(frag);
      }
    } else {
      modalGallery.hidden = true;
      modalMainImg.src = BLANK_IMG;
      modalMainImg.alt = '';
    }

    const actionsFrag = document.createDocumentFragment();
    data.links.forEach((lnk) => {
      actionsFrag.appendChild(
        createLinkBtn(lnk.url, lnk.label, lnk.primary ? 'btn btn-secondary btn-sm' : 'btn btn-ghost btn-sm', false)
      );
    });
    actionsFrag.appendChild(
      createLinkBtn(
        `https://wa.me/51936081881?text=${encodeURIComponent(data.whatsappText)}`,
        'Cotizar similar por WhatsApp',
        'btn btn-primary btn-sm',
        false
      )
    );
    modalActions.textContent = '';
    modalActions.appendChild(actionsFrag);

    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
    caseModal.querySelector('.case-modal-dialog').scrollTop = 0;
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';

    // Release decoded bitmap & child nodes from RAM immediately
    modalMainImg.src = BLANK_IMG;
    modalMainImg.alt = '';
    modalThumbs.textContent = '';
    modalActions.textContent = '';
    activeImages = [];

    if (lastProjectTrigger && typeof lastProjectTrigger.focus === 'function') {
      lastProjectTrigger.focus();
    }
  }

  function renderCertVariant(item) {
    certImg.src = item.img;
    certImg.alt = item.alt;

    const frag = document.createDocumentFragment();
    if (item.pdf) {
      frag.appendChild(createLinkBtn(item.pdf, 'Descargar PDF oficial', 'btn btn-primary btn-sm', true));
    }
    if (item.verifyUrl) {
      frag.appendChild(
        createLinkBtn(
          item.verifyUrl,
          item.verifyLabel || 'Verificar credencial ↗',
          item.pdf ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm',
          false
        )
      );
    }
    certActions.textContent = '';
    certActions.appendChild(frag);
  }

  function openCertModal(certId, triggerEl) {
    const cert = CERTIFICATES_DATA[certId];
    if (!cert || !certModal) return;

    lastCertTrigger = triggerEl || document.activeElement;
    certTitle.textContent = cert.title;
    certMeta.textContent = cert.meta;
    certDesc.textContent = cert.desc;
    activeCertItems = cert.items || [];

    certVariants.textContent = '';
    if (activeCertItems.length > 1) {
      certVariants.hidden = false;
      const frag = document.createDocumentFragment();
      activeCertItems.forEach((item, idx) => {
        const vBtn = document.createElement('button');
        vBtn.type = 'button';
        vBtn.className = idx === 0 ? 'cert-variant-btn is-active' : 'cert-variant-btn';
        vBtn.setAttribute('data-cert-idx', String(idx));
        vBtn.textContent = item.label;
        frag.appendChild(vBtn);
      });
      certVariants.appendChild(frag);
    } else {
      certVariants.hidden = true;
    }

    if (activeCertItems[0]) {
      renderCertVariant(activeCertItems[0]);
    }
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    certModal.querySelector('.case-modal-dialog').scrollTop = 0;
    certClose.focus();
  }

  function closeCertModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';

    // Release decoded certificate bitmap from RAM immediately
    certImg.src = BLANK_IMG;
    certImg.alt = '';
    certVariants.textContent = '';
    certActions.textContent = '';
    activeCertItems = [];

    if (lastCertTrigger && typeof lastCertTrigger.focus === 'function') {
      lastCertTrigger.focus();
    }
  }

  /* Delegated clicks inside modal thumbnails & certificate variants */
  if (modalThumbs) {
    modalThumbs.addEventListener('click', (e) => {
      const thumbBtn = e.target.closest('.modal-thumb');
      if (!thumbBtn) return;
      const idx = Number(thumbBtn.getAttribute('data-thumb-idx'));
      const imgObj = activeImages[idx];
      if (!imgObj) return;
      modalMainImg.src = imgObj.src;
      modalMainImg.alt = imgObj.alt;
      modalThumbs.querySelectorAll('.modal-thumb').forEach((t) => t.classList.toggle('is-active', t === thumbBtn));
    });
  }

  if (certVariants) {
    certVariants.addEventListener('click', (e) => {
      const vBtn = e.target.closest('.cert-variant-btn');
      if (!vBtn) return;
      const idx = Number(vBtn.getAttribute('data-cert-idx'));
      const item = activeCertItems[idx];
      if (!item) return;
      certVariants.querySelectorAll('.cert-variant-btn').forEach((b) => b.classList.toggle('is-active', b === vBtn));
      renderCertVariant(item);
    });
  }

  /* Single delegated document listener for opening case & certificate modals */
  document.addEventListener('click', (e) => {
    const caseBtn = e.target.closest('.open-case-btn, #stage-open-modal');
    if (caseBtn) {
      e.stopPropagation();
      openProjectModal(caseBtn.getAttribute('data-project-id'), caseBtn);
      return;
    }

    const certBtn = e.target.closest('.open-cert-btn');
    if (certBtn) {
      openCertModal(certBtn.getAttribute('data-cert-id'), certBtn);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
  if (certClose) certClose.addEventListener('click', closeCertModal);
  if (certBackdrop) certBackdrop.addEventListener('click', closeCertModal);

  window.PortfolioModals = {
    openProjectModal,
    closeProjectModal,
    openCertModal,
    closeCertModal
  };
})();
