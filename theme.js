// Runs in <head> so the saved theme applies before the page is drawn
const root = document.documentElement;
try { const saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch {}

document.addEventListener('DOMContentLoaded', () => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme';
  const label = () => button.textContent = isDark() ? '☀️ Light mode' : '🌙 Dark mode';
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    label();
  });
  system.addEventListener('change', label);
  label();
  document.querySelector('header').append(button);
});
