/* ============================================
   UX Researcher Portfolio — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  /*
   * Configuration
   * Change PORTFOLIO_PASSWORD to set the password users must enter.
   * For stronger protection, replace this client-side check with
   * a server-side solution. This approach provides a reasonable
   * barrier for a static portfolio site.
   */
  const PORTFOLIO_PASSWORD = 'uxresearch2026';

  /* ---------- DOM refs ---------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const modal = document.getElementById('password-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalError = document.getElementById('modal-error');
  const passwordForm = document.getElementById('password-form');
  const passwordInput = document.getElementById('project-password');
  const contactForm = document.getElementById('contact-form');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  let activeProject = null;

  /* ---------- Nav scroll effect ---------- */
  function handleScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile nav toggle ---------- */
  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Scroll-based fade-in ---------- */
  function setupFadeIn() {
    var targets = document.querySelectorAll(
      '.section-title, .section-subtitle, .about-grid, .timeline-item, ' +
      '.skill-card, .portfolio-card, .contact-grid'
    );
    targets.forEach(function (el) { el.classList.add('fade-in'); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) { observer.observe(el); });
  }
  setupFadeIn();

  /* ---------- Session-based unlock tracking ---------- */
  function getUnlocked() {
    try {
      return JSON.parse(sessionStorage.getItem('unlocked_projects') || '[]');
    } catch (e) {
      return [];
    }
  }

  function markUnlocked(projectId) {
    var list = getUnlocked();
    if (list.indexOf(projectId) === -1) {
      list.push(projectId);
      sessionStorage.setItem('unlocked_projects', JSON.stringify(list));
    }
  }

  function isUnlocked(projectId) {
    return getUnlocked().indexOf(projectId) !== -1;
  }

  function restoreUnlockedState() {
    portfolioCards.forEach(function (card) {
      var id = card.getAttribute('data-project');
      if (isUnlocked(id)) {
        card.classList.add('unlocked');
      }
    });
  }
  restoreUnlockedState();

  /* ---------- Portfolio card click → modal ---------- */
  portfolioCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var projectId = card.getAttribute('data-project');
      var projectTitle = card.querySelector('.portfolio-info h3').textContent;

      if (isUnlocked(projectId)) {
        navigateToProject(projectId);
        return;
      }

      activeProject = projectId;
      modalTitle.textContent = 'Unlock: ' + projectTitle;
      modalError.textContent = '';
      passwordInput.value = '';
      openModal();
    });
  });

  /* ---------- Password form submit ---------- */
  passwordForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var entered = passwordInput.value.trim();

    if (entered === PORTFOLIO_PASSWORD) {
      markUnlocked(activeProject);

      var card = document.querySelector('[data-project="' + activeProject + '"]');
      if (card) card.classList.add('unlocked');

      closeModal();
      setTimeout(function () {
        navigateToProject(activeProject);
      }, 350);
    } else {
      modalError.textContent = 'Incorrect password. Please try again.';
      passwordInput.value = '';
      passwordInput.focus();
      passwordForm.classList.add('shake');
      setTimeout(function () {
        passwordForm.classList.remove('shake');
      }, 500);
    }
  });

  /* ---------- Modal helpers ---------- */
  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { passwordInput.focus(); }, 200);
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    activeProject = null;
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  /* ---------- Project navigation ---------- */
  function navigateToProject(projectId) {
    window.location.href = 'projects/' + projectId + '.html';
  }

  /* ---------- Contact form (static placeholder) ---------- */
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var btn = contactForm.querySelector('button[type="submit"]');
    var origText = btn.textContent;
    btn.textContent = 'Sent!';
    btn.disabled = true;

    setTimeout(function () {
      btn.textContent = origText;
      btn.disabled = false;
      contactForm.reset();
    }, 2500);
  });

  /* ---------- Smooth anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
