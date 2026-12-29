/* ==========================================================================
   DHANUSHIA R — PORTFOLIO INTERACTIVE SCRIPT
   Easy-to-edit configuration lives right at the top of this file.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. EDITABLE CONTACT INFORMATION
     ------------------------------------------------------------------------ */
  const CONTACT_EMAIL = 'rajkumardhanushia@gmail.com';

  /* ------------------------------------------------------------------------
     2. PROJECT DATA
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    rescuelink: {
      category: 'Hardware Innovation / Disaster Management / Hackathon Project',
      title: 'RescueLink – Smart Flood Victim Location and Acknowledgement System',
      problemStatement: 'Flood Victims Are Hard to Locate.',
      overview: [
        'RescueLink is a hardware-based emergency communication system designed to address the difficulty of locating victims during flood disasters. The project focuses on enabling individuals in distress to send an SOS alert containing location information and receive an acknowledgement indicating whether their emergency message has been received.',
        'The proposed system combines Arduino-based hardware, GPS location tracking and GSM communication to support emergency information sharing. Its two-way SOS acknowledgement concept aims to reduce uncertainty for victims and assist rescue teams in identifying individuals who require help.',
        'The project was developed as a team-based innovation during a 24-hour hardware hackathon, with a focus on disaster management, practical problem-solving and accessible emergency communication.',
      ],
      note: 'Proposed concept developed during a 24-hour hardware hackathon. This portfolio does not claim that all proposed functions have been fully tested or deployed in real emergencies.',
      hackathon: {
        event: 'KPRIET Fusion – 24-Hour Hardware Hackathon',
        team: 'The Sparkers',
        theme: 'Safety, Security and Disaster Management',
        category: 'Hardware Innovation / Disaster Management',
      },
      objectives: [
        'Help locate flood victims during emergencies.',
        'Enable emergency SOS communication.',
        'Share location information with rescue personnel.',
        'Provide acknowledgement of emergency message reception.',
        'Support effective rescue coordination.',
        'Reduce communication uncertainty during disasters.',
      ],
      components: [
        'Arduino Uno',
        'SIM800L GSM module',
        'GPS module',
        'SOS push button',
        'Red LED',
        'Green LED',
        'Battery power supply',
        'Protective plastic enclosure',
      ],
      workingConcept: [
        'A person activates the SOS button during an emergency.',
        'The GPS module provides location information.',
        'The GSM module is intended to transmit the emergency alert.',
        'The system receives an acknowledgement when supported by the communication setup.',
        'A green LED indicates successful acknowledgement.',
        'A red LED indicates that acknowledgement has not been received.',
      ],
      features: [
        'SOS emergency alert.',
        'GPS-based location sharing.',
        'GSM-based communication.',
        'Two-way acknowledgement concept.',
        'LED-based status indication.',
        'Portable hardware design.',
        'Disaster management application.',
      ],
    },

    'plastic-paver': {
      category: 'Project Expo / Academic Project',
      title: 'Plastic Paver Blocks and Acoustic Panels',
      description:
        'Participated in the Project Expo at KPR Institute of Engineering and Technology with the project titled Plastic Paver Blocks and Acoustic Panels.',
      details: {
        'Project Title': 'Plastic Paver Blocks and Acoustic Panels',
        Institution: 'KPR Institute of Engineering and Technology',
        Department: 'Department of Science and Humanities',
        Date: '8 September 2026',
        Recognition: 'Participation',
      },
    },

    nexora: {
      category: 'Technical Presentation / Innovation',
      title: 'NEXORA',
      description:
        "NEXORA is an innovative concept presented at Tech Talks during INVICTUS '26, a National Level Technical Symposium held at Government College of Technology, Coimbatore. The presentation provided an opportunity to explore innovative ideas, communicate technical concepts and gain exposure to engineering innovation beyond the classroom.",
      details: {
        Event: "Tech Talks – INVICTUS '26",
        Institution: 'Government College of Technology, Coimbatore.',
        'Organized by': 'Mechanical Engineering Association, Department of Mechanical Engineering.',
        Date: '8 October 2026.',
        Recognition: 'Certificate of Participation.',
      },
      purpose: [
        'Explore innovative technological concepts.',
        'Develop technical presentation and communication skills.',
        'Encourage creative thinking and problem-solving.',
        'Gain exposure to technical discussions and engineering innovation.',
      ],
      outcomes: [
        'Technical knowledge.',
        'Presentation skills.',
        'Research and analytical thinking.',
        'Communication skills.',
        'Team collaboration.',
      ],
    },
  };

  /* ------------------------------------------------------------------------
     3. CERTIFICATES DATA (All 3 uploaded participation certificates)
        Replace image paths here if you move or rename your certificate files.
     ------------------------------------------------------------------------ */
  const CERTIFICATES_DATA = [
    {
      title: "Tech Talks – INVICTUS '26",
      subtitle: "Certificate of Participation • Government College of Technology, Coimbatore • 8 October 2026",
      src: 'assets/certificates/tech-talks.jpg',
      alt: "Original Certificate of Participation awarded to Dhanushia R for Tech Talks at INVICTUS '26, Government College of Technology, Coimbatore, dated 8 October 2026",
    },
    {
      title: 'Project Expo – Plastic Paver Blocks and Acoustic Panels',
      subtitle: 'Certificate of Participation • KPR Institute of Engineering and Technology • 8 September 2026',
      src: 'assets/certificates/project-expo.jpg',
      alt: 'Original Certificate of Participation awarded to Dhanushia R for the Project Expo project Plastic Paver Blocks and Acoustic Panels at KPR Institute of Engineering and Technology, dated 8 September 2026',
    },
    {
      title: 'FUSION 2026 – 24-Hours Hardware Hackathon',
      subtitle: 'Certificate of Participation • KPR Institute of Engineering and Technology • 04 – 05 December 2026',
      src: 'assets/certificates/fusion-2026.jpg',
      alt: 'Original Certificate of Participation awarded to Dhanushia for FUSION 2026 – 24-Hours Hardware Hackathon on Theme 6 – Safety, Security and Disaster Management at KPR Institute of Engineering and Technology, dated 04 – 05 December 2026',
    },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     4. SAFE HTML ESCAPING HELPER
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  /* ------------------------------------------------------------------------
     5. IMAGE FALLBACK HANDLING (Profile & Certificate images)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('img[data-fallback-target]').forEach((img) => {
    const showFallback = () => {
      const targetId = img.getAttribute('data-fallback-target');
      const fallback = targetId ? document.getElementById(targetId) : null;
      img.hidden = true;
      if (fallback) fallback.hidden = false;
    };

    img.addEventListener('error', showFallback);
    // Catch images that already failed before the listener attached
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  /* ------------------------------------------------------------------------
     6. SCROLL PROGRESS BAR & STICKY NAVBAR STATE
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 24);
    }

    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ------------------------------------------------------------------------
     8. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('open', isOpen);
    if (navBackdrop) navBackdrop.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setMenuOpen(false));
  }

  // Automatically close the mobile menu after selecting a section
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. ACTIVE SECTION INDICATOR (Scroll Spy)
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNavLink(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveSection() {
    if (!sections.length) return;
    const scrollPos = window.scrollY + 180;
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (nearBottom) {
      setActiveNavLink(sections[sections.length - 1].id);
      return;
    }

    let currentId = sections[0].id;
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }
    setActiveNavLink(currentId);
  }

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();

  /* ------------------------------------------------------------------------
     10. SCROLL-TRIGGERED REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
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

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     11. SUBTLE CARD CURSOR SPOTLIGHT (Desktop fine pointers only)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--spot-x', `${x}px`);
        card.style.setProperty('--spot-y', `${y}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. ACCESSIBLE FOCUS TRAP HELPER FOR MODALS
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function trapFocus(modalEl, event) {
    if (event.key !== 'Tab') return;
    const focusables = modalEl.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     13. PROJECT DETAIL MODAL
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const projectModalCategory = document.getElementById('projectModalCategory');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalBody = document.getElementById('projectModalBody');
  const projectModalClose = document.getElementById('projectModalClose');

  function buildProjectModalHtml(key) {
    const project = PROJECTS_DATA[key];
    if (!project) return '';

    if (key === 'rescuelink') {
      return `
        <div class="modal-section">
          <h4>Problem Statement</h4>
          <div class="modal-callout">
            <p>${escapeHtml(project.problemStatement)}</p>
          </div>
        </div>

        <div class="modal-section">
          <h4>Project Overview</h4>
          ${project.overview.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
        </div>

        <div class="modal-disclaimer">
          <strong>Status Note:</strong> ${escapeHtml(project.note)}
        </div>

        <div class="modal-section">
          <h4>Hackathon Details</h4>
          <div class="modal-kv-grid">
            <div class="modal-kv">
              <span class="modal-kv__label">Event</span>
              <span class="modal-kv__value">${escapeHtml(project.hackathon.event)}</span>
            </div>
            <div class="modal-kv">
              <span class="modal-kv__label">Team</span>
              <span class="modal-kv__value">${escapeHtml(project.hackathon.team)}</span>
            </div>
            <div class="modal-kv">
              <span class="modal-kv__label">Theme</span>
              <span class="modal-kv__value">${escapeHtml(project.hackathon.theme)}</span>
            </div>
            <div class="modal-kv">
              <span class="modal-kv__label">Category</span>
              <span class="modal-kv__value">${escapeHtml(project.hackathon.category)}</span>
            </div>
          </div>
        </div>

        <div class="modal-section">
          <h4>Project Objectives</h4>
          <ul class="modal-list">
            ${project.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Components Used or Planned for Integration</h4>
          <div class="modal-chip-row">
            ${project.components.map((comp) => `<span class="modal-chip">${escapeHtml(comp)}</span>`).join('')}
          </div>
        </div>

        <div class="modal-section">
          <h4>Proposed Working Concept</h4>
          <ol class="modal-steps">
            ${project.workingConcept.map((step) => `<li><span>${escapeHtml(step)}</span></li>`).join('')}
          </ol>
        </div>

        <div class="modal-section">
          <h4>Key Features</h4>
          <ul class="modal-list">
            ${project.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    if (key === 'plastic-paver') {
      const detailCards = Object.entries(project.details)
        .map(
          ([label, value]) => `
            <div class="modal-kv">
              <span class="modal-kv__label">${escapeHtml(label)}</span>
              <span class="modal-kv__value">${escapeHtml(value)}</span>
            </div>
          `
        )
        .join('');

      return `
        <div class="modal-section">
          <h4>Overview</h4>
          <p>${escapeHtml(project.description)}</p>
        </div>

        <div class="modal-section">
          <h4>Project Details</h4>
          <div class="modal-kv-grid">
            ${detailCards}
          </div>
        </div>
      `;
    }

    if (key === 'nexora') {
      const detailCards = Object.entries(project.details)
        .map(
          ([label, value]) => `
            <div class="modal-kv">
              <span class="modal-kv__label">${escapeHtml(label)}</span>
              <span class="modal-kv__value">${escapeHtml(value)}</span>
            </div>
          `
        )
        .join('');

      return `
        <div class="modal-section">
          <h4>Project Description</h4>
          <p>${escapeHtml(project.description)}</p>
        </div>

        <div class="modal-section">
          <h4>Event Details</h4>
          <div class="modal-kv-grid">
            ${detailCards}
          </div>
        </div>

        <div class="modal-section">
          <h4>Project Purpose</h4>
          <ul class="modal-list modal-list--purple">
            ${project.purpose.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Learning Outcomes</h4>
          <div class="modal-chip-row">
            ${project.outcomes.map((item) => `<span class="modal-chip modal-chip--purple">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>
      `;
    }

    return '';
  }

  function openProjectModal(key) {
    const project = PROJECTS_DATA[key];
    if (!project || !projectModal) return;

    lastFocusedElement = document.activeElement;
    projectModalCategory.textContent = project.category;
    projectModalTitle.textContent = project.title;
    projectModalBody.innerHTML = buildProjectModalHtml(key);

    projectModal.hidden = false;
    document.body.classList.add('modal-open');
    projectModalBody.scrollTop = 0;

    if (projectModalClose) projectModalClose.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-open-project'));
    });
  });

  if (projectModalClose) {
    projectModalClose.addEventListener('click', closeProjectModal);
  }

  document.querySelectorAll('[data-close-modal="project"]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  /* ------------------------------------------------------------------------
     14. CERTIFICATE LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  const certModal = document.getElementById('certificateModal');
  const certModalTitle = document.getElementById('certificateModalTitle');
  const certModalSubtitle = document.getElementById('certificateModalSubtitle');
  const certModalImg = document.getElementById('certificateModalImg');
  const certModalFallback = document.getElementById('certificateModalFallback');
  const certModalFallbackPath = document.getElementById('certificateModalFallbackPath');
  const certCounter = document.getElementById('certificateCounter');
  const certPrevBtn = document.getElementById('certPrevBtn');
  const certNextBtn = document.getElementById('certNextBtn');
  const certModalClose = document.getElementById('certificateModalClose');

  let currentCertIndex = 0;

  function renderCertificate(index) {
    const total = CERTIFICATES_DATA.length;
    currentCertIndex = (index + total) % total;
    const cert = CERTIFICATES_DATA[currentCertIndex];

    certModalTitle.textContent = cert.title;
    certModalSubtitle.textContent = cert.subtitle;
    certCounter.textContent = `${currentCertIndex + 1} / ${total}`;

    certModalImg.hidden = false;
    certModalFallback.hidden = true;
    certModalImg.alt = cert.alt;
    certModalImg.src = cert.src;

    certModalImg.onerror = () => {
      certModalImg.hidden = true;
      certModalFallback.hidden = false;
      certModalFallbackPath.textContent = 'Please check back later.';
    };
  }

  function openCertificateModal(index) {
    if (!certModal) return;
    lastFocusedElement = document.activeElement;
    renderCertificate(index);
    certModal.hidden = false;
    document.body.classList.add('modal-open');
    if (certModalClose) certModalClose.focus();
  }

  function closeCertificateModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-open-certificate]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number.parseInt(trigger.getAttribute('data-open-certificate'), 10);
      openCertificateModal(Number.isNaN(idx) ? 0 : idx);
    });
  });

  if (certPrevBtn) {
    certPrevBtn.addEventListener('click', () => renderCertificate(currentCertIndex - 1));
  }
  if (certNextBtn) {
    certNextBtn.addEventListener('click', () => renderCertificate(currentCertIndex + 1));
  }
  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertificateModal);
  }
  document.querySelectorAll('[data-close-modal="certificate"]').forEach((el) => {
    el.addEventListener('click', closeCertificateModal);
  });

  /* Global keyboard handling (Escape, Arrow navigation, Focus trap) */
  document.addEventListener('keydown', (event) => {
    if (projectModal && !projectModal.hidden) {
      if (event.key === 'Escape') {
        closeProjectModal();
      } else {
        trapFocus(projectModal, event);
      }
      return;
    }

    if (certModal && !certModal.hidden) {
      if (event.key === 'Escape') {
        closeCertificateModal();
      } else if (event.key === 'ArrowLeft') {
        renderCertificate(currentCertIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderCertificate(currentCertIndex + 1);
      } else {
        trapFocus(certModal, event);
      }
      return;
    }

    if (event.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      setMenuOpen(false);
      if (navToggle) navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------------
     15. COPY EMAIL FUNCTIONALITY
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const copyStatus = document.getElementById('copyStatus');
  let copyResetTimer = null;

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // Fallback for local file:// previews
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(CONTACT_EMAIL);
        if (copyEmailLabel) copyEmailLabel.textContent = 'Email Copied!';
        if (copyStatus) copyStatus.textContent = `Copied ${CONTACT_EMAIL} to clipboard.`;
        copyEmailBtn.classList.add('is-copied');
      } catch {
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copy Failed';
        if (copyStatus) copyStatus.textContent = `Please copy manually: ${CONTACT_EMAIL}`;
      }

      clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copy Email';
        copyEmailBtn.classList.remove('is-copied');
      }, 2400);
    });
  }

  /* ------------------------------------------------------------------------
     16. BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }
})();
