// Notes box: saves text in localStorage so it survives a reload.
// Usage: <textarea id="notes" data-key="unique-page-key"></textarea> then include this file.
(function () {
  const box = document.getElementById('notes');
  if (!box) return;
  const key = 'hub-notes-' + (box.dataset.key || location.pathname);
  box.value = localStorage.getItem(key) || '';
  box.addEventListener('input', () => {
    localStorage.setItem(key, box.value);
    const s = document.getElementById('status');
    if (s) s.textContent = 'Saved';
  });
})();
