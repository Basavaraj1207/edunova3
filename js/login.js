/**
 * EDUNOVA — Login Authentication Controller
 * Role selection enforcement, validation, password toggle, and prototype feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initFormValidation();
  initGoogleLogin();
  initForgotPasswordModal();
  initRegisterStudentModal();
});

const SPECIAL_PORTAL_CREDENTIALS = {
  college: {
    ids: ['college@edunova.edu', 'college'],
    password: 'College@123'
  },
  company: {
    ids: ['company@edunova.edu', 'company'],
    password: 'Company@123'
  }
};

function resolveSpecialRole(identifier) {
  const normalized = identifier.trim().toLowerCase();
  for (const [role, creds] of Object.entries(SPECIAL_PORTAL_CREDENTIALS)) {
    if (creds.ids.includes(normalized)) {
      return { role, creds };
    }
  }
  return null;
}

/**
 * Password Visibility Toggle
 */
function initPasswordToggle() {
  const toggleBtn = document.querySelector('.password-toggle-btn');
  const passwordInput = document.getElementById('password-input');

  if (!toggleBtn || !passwordInput) return;

  const eyeIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  `;

  const eyeOffIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  `;

  toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    if (isPassword) {
      passwordInput.type = 'text';
      toggleBtn.innerHTML = eyeOffIcon;
      toggleBtn.setAttribute('aria-label', 'Hide password');
    } else {
      passwordInput.type = 'password';
      toggleBtn.innerHTML = eyeIcon;
      toggleBtn.setAttribute('aria-label', 'Show password');
    }
  });
}

/**
 * Form Validation & Prototype Submission
 */
function initFormValidation() {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('email-input');
  const passwordInput = document.getElementById('password-input');
  const emailFeedback = document.getElementById('email-feedback');
  const passwordFeedback = document.getElementById('password-feedback');
  const submitBtn = document.getElementById('login-submit-btn');

  if (!form || !emailInput || !passwordInput || !submitBtn) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidIdentifier = (val) => emailRegex.test(val) || Boolean(resolveSpecialRole(val));

  // Real-time email validation
  emailInput.addEventListener('input', () => {
    const val = emailInput.value.trim();
    if (!val) {
      emailInput.classList.remove('is-valid', 'is-invalid');
      emailFeedback.classList.remove('show');
    } else if (isValidIdentifier(val)) {
      emailInput.classList.remove('is-invalid');
      emailInput.classList.add('is-valid');
      emailFeedback.classList.remove('show');
    } else {
      emailInput.classList.remove('is-valid');
      emailInput.classList.add('is-invalid');
      emailFeedback.textContent = 'Please enter a valid academic or corporate email address.';
      emailFeedback.classList.add('show');
    }
  });

  // Real-time password validation
  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    if (!val) {
      passwordInput.classList.remove('is-valid', 'is-invalid');
      passwordFeedback.classList.remove('show');
    } else if (val.length >= 8) {
      passwordInput.classList.remove('is-invalid');
      passwordInput.classList.add('is-valid');
      passwordFeedback.classList.remove('show');
    } else {
      passwordInput.classList.remove('is-valid');
      passwordInput.classList.add('is-invalid');
      passwordFeedback.textContent = 'Password must be at least 8 characters in length.';
      passwordFeedback.classList.add('show');
    }
  });

  // Form Submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let hasError = false;

    // Check Email / ID
    if (!email) {
      emailInput.classList.add('is-invalid');
      emailFeedback.textContent = 'Email address is required.';
      emailFeedback.classList.add('show');
      hasError = true;
    } else if (!isValidIdentifier(email)) {
      emailInput.classList.add('is-invalid');
      emailFeedback.textContent = 'Please enter a valid email format (e.g., user@domain.edu).';
      emailFeedback.classList.add('show');
      hasError = true;
    }

    // Check Password
    if (!password) {
      passwordInput.classList.add('is-invalid');
      passwordFeedback.textContent = 'Password is required.';
      passwordFeedback.classList.add('show');
      hasError = true;
    } else if (password.length < 8) {
      passwordInput.classList.add('is-invalid');
      passwordFeedback.textContent = 'Password must be at least 8 characters.';
      passwordFeedback.classList.add('show');
      hasError = true;
    }

    if (hasError) {
      showBanner('error', 'Please resolve the highlighted validation errors above.');
      return;
    }

    // Determine target role from credentials (Student by default; College/Company if matching ID & password)
    let resolvedRole = 'student';
    let studentName = email.split('@')[0];
    const specialMatch = resolveSpecialRole(email);
    if (specialMatch) {
      if (password !== specialMatch.creds.password) {
        passwordInput.classList.remove('is-valid');
        passwordInput.classList.add('is-invalid');
        passwordFeedback.textContent = 'Incorrect password for this portal account.';
        passwordFeedback.classList.add('show');
        showBanner('error', 'Authentication Failed: Invalid credentials.');
        return;
      }
      resolvedRole = specialMatch.role;
    } else {
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      hideBanner();

      let firebaseHandled = false;
      if (window.EdunovaBackend && typeof window.EdunovaBackend.loginStudent === 'function') {
        try {
          const profile = await window.EdunovaBackend.loginStudent(email, password);
          studentName = profile.name || studentName;
          if (profile.uid) sessionStorage.setItem('edunova_uid', profile.uid);
          firebaseHandled = true;
        } catch (err) {
          const code = err && err.code ? err.code : '';
          if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            passwordInput.classList.remove('is-valid');
            passwordInput.classList.add('is-invalid');
            passwordFeedback.textContent = 'Incorrect password for this student account.';
            passwordFeedback.classList.add('show');
            showBanner('error', 'Authentication Failed: Invalid credentials.');
            return;
          }
        }
      }

      if (!firebaseHandled) {
        const registered = getRegisteredStudents().find(
          s => s.email.toLowerCase() === email.toLowerCase()
        );
        if (registered && registered.password !== password) {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
          passwordInput.classList.remove('is-valid');
          passwordInput.classList.add('is-invalid');
          passwordFeedback.textContent = 'Incorrect password for this registered student account.';
          passwordFeedback.classList.add('show');
          showBanner('error', 'Authentication Failed: Invalid credentials.');
          return;
        }
        if (registered && registered.name) {
          studentName = registered.name;
        }
      }
    }

    // Begin Validation & Authentication Loading State
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    hideBanner();

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      const roleCapitalized = resolvedRole.charAt(0).toUpperCase() + resolvedRole.slice(1);

      // Save authenticated session state
      sessionStorage.setItem('edunova_role', resolvedRole);
      sessionStorage.setItem('edunova_email', email);
      if (resolvedRole === 'student') {
        sessionStorage.setItem('edunova_name', studentName);
      }
      sessionStorage.setItem('edunova_authenticated', 'true');

      showBanner(
        'success',
        `Authentication Verified: Verified as [${roleCapitalized}]. Entering your secure portal...`
      );

      // Smooth redirection to the authenticated stakeholder dashboard
      setTimeout(() => {
        window.location.href = `dashboard.html?role=${encodeURIComponent(resolvedRole)}`;
      }, 750);
    }, 900);
  });
}

/**
 * Google Sign-In via Firebase Auth
 */
function initGoogleLogin() {
  const googleBtn = document.getElementById('google-login-btn');
  if (!googleBtn) return;

  function completeGoogleSession(profile) {
    sessionStorage.setItem('edunova_role', 'student');
    sessionStorage.setItem('edunova_email', profile.email || '');
    sessionStorage.setItem('edunova_name', profile.name || 'Student');
    if (profile.uid) sessionStorage.setItem('edunova_uid', profile.uid);
    sessionStorage.setItem('edunova_authenticated', 'true');

    showBanner('success', `Signed in with Google as ${profile.name}. Entering your Student Portal...`);
    setTimeout(() => {
      window.location.href = 'dashboard.html?role=student';
    }, 650);
  }

  if (window.EdunovaBackend && typeof window.EdunovaBackend.checkGoogleRedirectResult === 'function') {
    window.EdunovaBackend.checkGoogleRedirectResult()
      .then((profile) => {
        if (profile) completeGoogleSession(profile);
      })
      .catch(() => {});
  }

  googleBtn.addEventListener('click', async () => {
    if (window.location.protocol === 'file:') {
      showBanner('error', 'Google Sign-In cannot run from a file:// URL. Please open the site through a local server (http://localhost) so Firebase Auth can run.');
      return;
    }

    if (!window.EdunovaBackend || typeof window.EdunovaBackend.loginWithGoogle !== 'function') {
      showBanner('error', 'Firebase backend failed to load. Check your internet connection and ensure you are running on http://localhost.');
      return;
    }

    googleBtn.disabled = true;
    hideBanner();

    try {
      const profile = await window.EdunovaBackend.loginWithGoogle();
      if (profile) {
        completeGoogleSession(profile);
      }
    } catch (err) {
      googleBtn.disabled = false;
      const code = err && err.code ? err.code : '';
      if (code === 'auth/popup-closed-by-user') {
        showBanner('error', 'Google sign-in popup was closed before completing.');
      } else if (code === 'auth/operation-not-allowed') {
        showBanner('error', 'Google Sign-In is not enabled in Firebase Console. Enable Google under Authentication → Sign-in method.');
      } else if (code === 'auth/unauthorized-domain') {
        showBanner('error', `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Add it in Firebase Console → Authentication → Settings → Authorized domains.`);
      } else {
        showBanner('error', err && err.message ? err.message : 'Google sign-in failed. Ensure Google provider is enabled in Firebase Console.');
      }
    }
  });
}

/**
 * Notification Banner Helpers
 */
function showBanner(type, message) {
  const banner = document.getElementById('login-feedback-banner');
  const bannerText = document.getElementById('banner-message-text');
  const bannerIcon = document.getElementById('banner-icon-container');

  if (!banner || !bannerText) return;

  banner.className = 'login-feedback-banner';

  if (type === 'error') {
    banner.classList.add('show-error');
    if (bannerIcon) {
      bannerIcon.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      `;
    }
  } else {
    banner.classList.add('show-success');
    if (bannerIcon) {
      bannerIcon.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="banner-icon">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      `;
    }
  }

  bannerText.textContent = message;
}

function hideBanner() {
  const banner = document.getElementById('login-feedback-banner');
  if (banner) {
    banner.className = 'login-feedback-banner';
  }
}

/**
 * Forgot Password Dialog
 */
function initForgotPasswordModal() {
  const forgotLink = document.querySelector('.forgot-password-link');
  const modal = document.getElementById('forgot-password-modal');
  const closeBtn = document.querySelector('.modal-close-btn');
  const resetForm = document.getElementById('reset-password-form');
  const resetFeedback = document.getElementById('reset-feedback');

  if (!forgotLink || !modal) return;

  forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('is-active');
    if (resetFeedback) resetFeedback.textContent = '';
  });

  const closeModal = () => {
    modal.classList.remove('is-active');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });

  if (resetForm) {
    resetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('reset-email-input');
      if (emailInput && emailInput.value.trim()) {
        resetFeedback.textContent = `A verification reset token has been dispatched to ${emailInput.value.trim()}. Please verify your institutional inbox.`;
        resetFeedback.style.color = 'var(--emerald-600)';
        resetFeedback.style.marginTop = '12px';
        resetFeedback.style.fontSize = '0.86rem';
        setTimeout(closeModal, 3000);
      }
    });
  }
}

const REGISTERED_STUDENTS_KEY = 'edunova_registered_students_v1';

function getRegisteredStudents() {
  try {
    const raw = localStorage.getItem(REGISTERED_STUDENTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveRegisteredStudent(student) {
  const list = getRegisteredStudents().filter(
    s => s.email.toLowerCase() !== student.email.toLowerCase()
  );
  list.push(student);
  localStorage.setItem(REGISTERED_STUDENTS_KEY, JSON.stringify(list));
}

/**
 * New Student Registration Dialog
 */
function initRegisterStudentModal() {
  const openLink = document.getElementById('open-register-link');
  const modal = document.getElementById('register-student-modal');
  const closeBtn = document.getElementById('register-close-btn');
  const regForm = document.getElementById('register-student-form');
  const regFeedback = document.getElementById('register-feedback');

  if (!openLink || !modal || !regForm) return;

  const closeModal = () => {
    modal.classList.remove('is-active');
  };

  openLink.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('is-active');
    if (regFeedback) regFeedback.textContent = '';
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name-input').value.trim();
    const email = document.getElementById('reg-email-input').value.trim();
    const password = document.getElementById('reg-password-input').value;
    const confirm = document.getElementById('reg-confirm-input').value;

    if (!name || !email || password.length < 8) {
      regFeedback.style.color = '#dc2626';
      regFeedback.textContent = 'Please fill all fields and use a password of at least 8 characters.';
      return;
    }

    if (resolveSpecialRole(email)) {
      regFeedback.style.color = '#dc2626';
      regFeedback.textContent = 'This institutional email is reserved. Please use your student email.';
      return;
    }

    if (password !== confirm) {
      regFeedback.style.color = '#dc2626';
      regFeedback.textContent = 'Passwords do not match. Please re-enter.';
      return;
    }

    if (window.EdunovaBackend && typeof window.EdunovaBackend.registerStudent === 'function') {
      try {
        regFeedback.style.color = 'var(--text-secondary)';
        regFeedback.textContent = 'Creating your Firebase student account...';
        const profile = await window.EdunovaBackend.registerStudent(name, email, password);
        if (profile && profile.uid) {
          sessionStorage.setItem('edunova_uid', profile.uid);
        }
      } catch (err) {
        const code = err && err.code ? err.code : '';
        if (code === 'auth/email-already-in-use') {
          regFeedback.style.color = '#dc2626';
          regFeedback.textContent = 'An account with this email already exists. Please sign in instead.';
          return;
        }
        // Fallback to local registration if Firebase Auth is offline or not yet enabled
      }
    }

    saveRegisteredStudent({ name, email, password });

    sessionStorage.setItem('edunova_role', 'student');
    sessionStorage.setItem('edunova_email', email);
    sessionStorage.setItem('edunova_name', name);
    sessionStorage.setItem('edunova_authenticated', 'true');

    regFeedback.style.color = 'var(--emerald-600)';
    regFeedback.textContent = `Account created for ${name}! Entering your Student Portal...`;

    setTimeout(() => {
      window.location.href = 'dashboard.html?role=student';
    }, 750);
  });
}
