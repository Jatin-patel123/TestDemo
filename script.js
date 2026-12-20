(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const copyBtn = document.getElementById('copy-email');
  const emailText = document.getElementById('email-text');
  const copyFeedback = document.getElementById('copy-feedback');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('theme', nextTheme);
    });
  }

  // Mobile navigation toggle
  if (menuToggle && navList) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('is-open', !expanded);
    });

    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        navList.classList.remove('is-open');
      });
    });
  }

  // Project category filtering
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');

      projectCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Copy email to clipboard
  if (copyBtn && emailText && copyFeedback) {
    let feedbackTimer;
    copyBtn.addEventListener('click', async function () {
      const address = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        copyFeedback.textContent = 'Email copied to clipboard.';
      } catch (_err) {
        copyFeedback.textContent = 'Copy manually: ' + address;
      }
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(function () {
        copyFeedback.textContent = '';
      }, 3000);
    });
  }

  // Contact form client-side validation & feedback
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      formStatus.classList.remove('is-success', 'is-error');

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.classList.add('is-error');
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('is-error');
        return;
      }

      formStatus.textContent =
        'Thanks, ' + name + '! This static demo validated your message (connect a backend or Formspree to send live emails).';
      formStatus.classList.add('is-success');
      contactForm.reset();
    });
  }
})();
