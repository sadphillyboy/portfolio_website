/* ============================================
   Project Page Auth Guard
   Checks if the user has unlocked this project via the portfolio password.
   If not, shows a full-page password gate before revealing content.
   ============================================ */

(function () {
  'use strict';

  const PORTFOLIO_PASSWORD = 'uxresearch2026';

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

  function getProjectId() {
    var path = window.location.pathname;
    var filename = path.split('/').pop().replace('.html', '');
    return filename;
  }

  var projectId = getProjectId();
  var unlocked = getUnlocked();

  if (unlocked.indexOf(projectId) !== -1) return;

  var article = document.querySelector('.project-page');
  var footer = document.querySelector('.footer');
  if (article) article.style.display = 'none';
  if (footer) footer.style.display = 'none';

  var gate = document.createElement('div');
  gate.className = 'auth-gate';
  gate.innerHTML =
    '<div class="auth-gate-inner">' +
      '<div class="auth-gate-icon">' +
        '<svg viewBox="0 0 48 48" fill="none">' +
          '<rect x="10" y="22" width="28" height="20" rx="4" stroke="currentColor" stroke-width="2.5"/>' +
          '<path d="M16 22v-6a8 8 0 0116 0v6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>' +
          '<circle cx="24" cy="33" r="3" fill="currentColor"/>' +
        '</svg>' +
      '</div>' +
      '<h2>This case study is protected</h2>' +
      '<p>Enter the portfolio password to view this project.</p>' +
      '<form id="auth-gate-form">' +
        '<div class="form-group">' +
          '<input type="password" id="gate-password" placeholder="Enter password" autocomplete="off" required>' +
        '</div>' +
        '<p class="auth-error" id="gate-error"></p>' +
        '<button type="submit" class="btn btn-primary btn-full">Unlock</button>' +
      '</form>' +
      '<a href="../index.html#portfolio" class="back-home">&larr; Back to portfolio</a>' +
    '</div>';

  document.body.appendChild(gate);

  var form = document.getElementById('auth-gate-form');
  var input = document.getElementById('gate-password');
  var error = document.getElementById('gate-error');

  setTimeout(function () { input.focus(); }, 100);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var entered = input.value.trim();

    if (entered === PORTFOLIO_PASSWORD) {
      markUnlocked(projectId);
      gate.style.opacity = '0';
      gate.style.transition = 'opacity 0.3s ease';

      setTimeout(function () {
        gate.remove();
        if (article) article.style.display = '';
        if (footer) footer.style.display = '';
      }, 300);
    } else {
      error.textContent = 'Incorrect password. Please try again.';
      input.value = '';
      input.focus();
      form.classList.add('shake');
      setTimeout(function () { form.classList.remove('shake'); }, 500);
    }
  });
})();
