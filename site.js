(() => {
  const button = document.querySelector('[data-theme-toggle]');
  const icon = document.querySelector('[data-theme-icon]');
  const label = document.querySelector('[data-theme-label]');
  const year = document.querySelector('.year');

  if (year) year.textContent = new Date().getFullYear();

  function setTheme(theme, save) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    if (button) {
      button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', String(isDark));
      button.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    if (save) {
      try { localStorage.setItem('rk-theme', isDark ? 'dark' : 'light'); } catch (e) {}
    }
  }

  let initial = 'light';
  try {
    const saved = localStorage.getItem('rk-theme');
    if (saved === 'dark' || saved === 'light') initial = saved;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) initial = 'dark';
  } catch (e) {}
  setTheme(initial, false);

  if (button) {
    button.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      setTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }
})();