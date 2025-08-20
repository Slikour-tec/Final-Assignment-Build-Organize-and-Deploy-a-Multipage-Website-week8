
/* Lindoh Craft Studios — Global JS */
(function() {
  // Mobile nav toggle
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('nav.primary');
  toggle && toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // Active nav link highlighting
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) {
      a.classList.add('active');
    }
  });

  // Theme toggle
  const themeBtn = document.querySelector('#theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  themeBtn && themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'));
  }, { threshold: .18 });
  revealEls.forEach(el => io.observe(el));

  // Simple form validation (contact page)
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      let ok = true;
      form.querySelectorAll('.error').forEach(n => n.textContent = '');

      if (!name.value.trim()) { ok = false; form.querySelector('#err-name').textContent = 'Please enter your name.'; }
      if (!email.value.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) { ok = false; form.querySelector('#err-email').textContent = 'Enter a valid email.'; }
      if (message.value.trim().length < 10) { ok = false; form.querySelector('#err-message').textContent = 'Message must be at least 10 characters.'; }

      if (ok) {
        form.querySelector('#form-status').textContent = 'Thanks! Your message was validated locally.';
        form.reset();
      }
    });
  }

  // Gallery filter (gallery page)
  const filterBtns = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('.gallery-item');
  if (filterBtns.length && items.length) {
    filterBtns.forEach(btn => btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      items.forEach(it => {
        it.style.display = (cat === 'all' || it.dataset.cat === cat) ? 'block' : 'none';
      });
    }));
  }
})();
