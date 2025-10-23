(function () {
  const root = document.documentElement;
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const subscribeForm = document.querySelector('[data-subscribe]');
  const formMessage = document.querySelector('[data-form-message]');
  const yearEl = document.querySelector('[data-year]');

  // Year in footer
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Theme persistence
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'light') {
    root.classList.add('light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = root.classList.toggle('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }

  // Fake subscribe handler
  if (subscribeForm && formMessage) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(subscribeForm);
      const email = data.get('email');
      if (typeof email !== 'string' || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        formMessage.textContent = 'Please enter a valid email.';
        formMessage.style.color = '#f87171';
        return;
      }
      formMessage.textContent = 'Thanks! You\'re on the list.';
      formMessage.style.color = '';
      subscribeForm.reset();
    });
  }
})();
