// Basic UI initialization and theme toggle
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toggle = document.querySelector('#themeToggle') || document.querySelector('.theme-toggle');
  const cards = Array.from(document.querySelectorAll('.card'));

  // Restore theme from localStorage
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') body.classList.add('dark');

  // Update aria state
  if (toggle) toggle.setAttribute('aria-pressed', body.classList.contains('dark'));

  // Stagger card fade-in
  cards.forEach((card, i) => {
    card.style.animationDelay = `${i * 200}ms`;
  });

  // Theme toggle handler
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      toggle.setAttribute('aria-pressed', isDark);
    });
  }
});

// Expose a small API if needed later
window.__vibe = {
  toggleTheme: () => document.body.classList.toggle('dark')
};
