// Theme toggle: system by default, click to force light or dark. Choice is saved in localStorage.
(function () {
  const root = document.documentElement, KEY = 'hub-theme';
  const saved = localStorage.getItem(KEY);
  if (saved) root.dataset.theme = saved;
  const btn = document.getElementById('theme');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem(KEY, root.dataset.theme);
  });
})();
