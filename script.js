const navToggle = document.querySelector('.nav__toggle');
const navList = document.getElementById('nav-list');
const metricValues = document.querySelectorAll('.metric-card__value');
const form = document.querySelector('.contact-form');
const hint = document.querySelector('.form__hint');
const yearEl = document.getElementById('year');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const inputs = form ? form.querySelectorAll('input, textarea') : [];

function toggleNav() {
  const isOpen = navList.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

if (navToggle && navList) {
  navToggle.addEventListener('click', toggleNav);

  navList.addEventListener('click', (event) => {
    if (event.target.tagName === 'A' && navList.classList.contains('is-open')) {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keyup', (event) => {
    if (event.key === 'Escape' && navList.classList.contains('is-open')) {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });
}

function animateMetrics(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const target = Number(el.dataset.target) || 0;
    const duration = 1400;
    const start = performance.now();

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString('ar-EG');
    } else {
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const current = Math.floor(progress * target);
        el.textContent = current.toLocaleString('ar-EG');

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    }
    observer.unobserve(el);
  });
}

const metricObserver = new IntersectionObserver(animateMetrics, {
  threshold: 0.4,
});

metricValues.forEach((el) => metricObserver.observe(el));

function clearErrors() {
  inputs.forEach((input) => input.classList.remove('is-invalid'));
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form || !hint) return;

  const formData = new FormData(form);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');
  clearErrors();

  if (!name || !email || !message) {
    inputs.forEach((input) => {
      if (!input.value) input.classList.add('is-invalid');
    });
    hint.textContent = 'يرجى تعبئة الحقول المطلوبة.';
    hint.style.color = '#ffb347';
    return;
  }

  if (!validateEmail(email)) {
    const emailInput = form.querySelector('input[type=\"email\"]');
    emailInput?.classList.add('is-invalid');
    hint.textContent = 'الرجاء إدخال بريد إلكتروني صحيح.';
    hint.style.color = '#ffb347';
    return;
  }

  hint.textContent = 'البيانات صحيحة، لكن لم يتم إرسال الرسالة لأن النموذج تجريبي حاليًا.';
  hint.style.color = 'var(--primary)';
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
