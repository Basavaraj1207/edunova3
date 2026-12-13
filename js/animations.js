/**
 * EDUNOVA — Animations & 3D Interactive Controller
 * IntersectionObserver reveals, directional scroll entrances, progress counters, 
 * smooth reading progress bar, floating back-to-top, and 3D card tilt physics.
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgressBar();
  initScrollReveal();
  initMetricCounters();
  initProgressBarScrollReveal();
  initNexusParallax();
  init3DTiltCards();
  initFloatingBackToTop();
});

/**
 * Creates and updates a glowing reading progress bar as the user scrolls
 */
function initScrollProgressBar() {
  let bar = document.getElementById('scroll-progress-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'scroll-progress-bar';
    bar.className = 'scroll-progress-bar';
    document.body.prepend(bar);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/**
 * Initializes IntersectionObserver to reveal elements on scroll with multiple entrance styles
 */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll(
    '.reveal-on-scroll, .reveal-fade, .reveal-from-left, .reveal-from-right, .reveal-scale, .reveal-flip-3d'
  );

  if (prefersReducedMotion) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Animates progress bars smoothly when scrolled into view
 */
function initProgressBarScrollReveal() {
  const bars = document.querySelectorAll('.progress-bar-fill');
  if (!bars.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const barObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-target-width') || bar.style.width || '85%';
        bar.style.width = '0%';
        bar.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            bar.style.width = targetWidth;
          }, 60);
        });
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.25 });

  bars.forEach(b => barObserver.observe(b));
}

/**
 * Floating Back-to-Top Button that reveals when scrolled down
 */
function initFloatingBackToTop() {
  let btn = document.querySelector('.floating-back-to-top');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'floating-back-to-top';
    btn.setAttribute('aria-label', 'Back to top of page');
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    `;
    document.body.appendChild(btn);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 380) {
          btn.classList.add('is-visible');
        } else {
          btn.classList.remove('is-visible');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Smooth metric counters when visible in viewport
 */
function initMetricCounters() {
  const counters = document.querySelectorAll('[data-counter-target]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countUp = (counter) => {
    const target = parseFloat(counter.getAttribute('data-counter-target'));
    const suffix = counter.getAttribute('data-counter-suffix') || '';
    const prefix = counter.getAttribute('data-counter-prefix') || '';
    const isDecimal = target % 1 !== 0;
    const duration = 1800; // ms
    const startTime = performance.now();

    const updateNumber = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeOut * target;

      if (isDecimal) {
        counter.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
      } else {
        counter.textContent = `${prefix}${Math.floor(currentVal).toLocaleString()}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        if (isDecimal) {
          counter.textContent = `${prefix}${target.toFixed(1)}${suffix}`;
        } else {
          counter.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
        }
      }
    };

    requestAnimationFrame(updateNumber);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        if (prefersReducedMotion) {
          const target = counter.getAttribute('data-counter-target');
          const suffix = counter.getAttribute('data-counter-suffix') || '';
          const prefix = counter.getAttribute('data-counter-prefix') || '';
          counter.textContent = `${prefix}${target}${suffix}`;
        } else {
          countUp(counter);
        }
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(counter => counterObserver.observe(counter));
}

/**
 * Smooth, dampened 3D mouse tracking & spatial parallax for the Hero Nexus stage
 */
function initNexusParallax() {
  const nexusCard = document.querySelector('.nexus-3d-stage, .nexus-composition');
  const heroSection = document.querySelector('.hero-section');
  if (!nexusCard || !heroSection || window.innerWidth < 1024) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;
  let animId = null;
  let isHovering = false;

  const lerp = (start, end, factor) => start + (end - start) * factor;

  function updateOrientation() {
    currentRotX = lerp(currentRotX, targetRotX, 0.08);
    currentRotY = lerp(currentRotY, targetRotY, 0.08);

    nexusCard.style.transform = `rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(10px)`;

    if (isHovering || Math.abs(targetRotX - currentRotX) > 0.04 || Math.abs(targetRotY - currentRotY) > 0.04) {
      animId = requestAnimationFrame(updateOrientation);
    } else {
      currentRotX = 0;
      currentRotY = 0;
      nexusCard.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
      nexusCard.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      animId = null;
    }
  }

  heroSection.addEventListener('mousemove', (e) => {
    isHovering = true;
    nexusCard.style.transition = 'none';

    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    // Pitch: up/down rotation around X axis (max 15 deg)
    targetRotX = -y * 15;
    // Yaw: left/right rotation around Y axis (max 15 deg)
    targetRotY = x * 15;

    if (!animId) {
      animId = requestAnimationFrame(updateOrientation);
    }
  });

  heroSection.addEventListener('mouseleave', () => {
    isHovering = false;
    targetRotX = 0;
    targetRotY = 0;
    if (!animId) {
      animId = requestAnimationFrame(updateOrientation);
    }
  });
}

/**
 * Dynamic 3D tilt and specular highlight coordinates for cards via CSS Variables
 */
function init3DTiltCards() {
  if (window.innerWidth < 992) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const tiltCards = document.querySelectorAll('.tilt-3d');
  tiltCards.forEach(card => {
    let ticking = false;

    card.addEventListener('mousemove', (e) => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        const rotateX = ((0.5 - (y / rect.height)) * 14).toFixed(2);
        const rotateY = (((x / rect.width) - 0.5) * 14).toFixed(2);

        card.style.setProperty('--tilt-x', `${rotateX}deg`);
        card.style.setProperty('--tilt-y', `${rotateY}deg`);
        card.style.setProperty('--glare-x', `${xPercent.toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${yPercent.toFixed(1)}%`);
        card.style.setProperty('--glare-opacity', '1');

        ticking = false;
      });
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--glare-opacity', '0');
    });
  });
}
