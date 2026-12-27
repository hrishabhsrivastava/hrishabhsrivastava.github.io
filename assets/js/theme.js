// Use the visitor's last choice, or else their device's setting
const saved = localStorage.getItem('theme');
const device = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.theme = saved || device;

// Runs when someone clicks the button in the menu
function switchTheme() {
  const now = document.documentElement.dataset.theme;
  const next = now === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
}
