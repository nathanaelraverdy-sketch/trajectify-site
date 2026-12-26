// The text follows the size set on the device. Browsers apply theirs to `rem`; on an iPhone, only the system's own text style
// knows it: 17 px at the usual size. Up to twice as large. From a sixth larger, or in a page enlarged to 150 % and more, `large` lets every screen scroll
(() => {
  const root = document.documentElement;
  function size() {
    root.style.fontSize = '';
    if (navigator.maxTouchPoints > 1 && CSS.supports('font', '-apple-system-body')) {
      const probe = document.createElement('span');
      probe.style.font = '-apple-system-body';
      root.append(probe);
      const scale = Math.min(2, parseFloat(getComputedStyle(probe).fontSize) / 17);
      probe.remove();
      if (scale > 1) root.style.fontSize = `${scale * 100}%`;
    }
    root.classList.toggle('large', parseFloat(getComputedStyle(root).fontSize) > 18.5 || innerWidth <= 300 || innerHeight <= 260);
  }
  size();
  addEventListener('resize', size);
  // The setting may have changed while the page was away: the charts are then drawn again
  const again = () => {
    const before = root.style.fontSize;
    size();
    if (root.style.fontSize !== before) dispatchEvent(new Event('resize'));
  };
  addEventListener('pageshow', again);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); });
})();

// Sync the page and simulator with the system before styles load.
(() => {
  try { localStorage.removeItem('trajectify-theme'); } catch { /* Storage may be disabled. */ }

  const system = matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    const theme = system.matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="color-scheme"]').content = theme;
    document.querySelector('meta[name="theme-color"]').content = system.matches ? '#0e1116' : '#f5f7fa';
    window.dispatchEvent(new Event('trajectify:theme'));
  }

  apply();
  if (system.addEventListener) system.addEventListener('change', apply);
  else system.addListener(apply);
})();
// The legal pages opened with the test link (?test) lead back to it
if (new URLSearchParams(location.search).has('test')) addEventListener('DOMContentLoaded', () => document.querySelectorAll('nav a, footer a').forEach(link => {
  const to = new URL(link.href);
  to.searchParams.set('test', '');
  link.href = to.href;
}));
