// Sync the page and simulator with the system before styles load.
(() => {
  try { localStorage.removeItem('trajectify-theme'); } catch { /* Storage may be disabled. */ }

  const system = matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    const theme = system.matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="color-scheme"]').content = theme;
    document.querySelector('meta[name="theme-color"]').content = system.matches ? '#303234' : '#e3eaf2';
    window.dispatchEvent(new Event('trajectify:theme'));
  }

  apply();
  if (system.addEventListener) system.addEventListener('change', apply);
  else system.addListener(apply);
})();
