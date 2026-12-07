const themeButton = document.querySelector('#theme-toggle');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
try { setTheme(localStorage.getItem('yiwen-theme') === 'dark'); } catch { setTheme(false); }
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  setTheme(dark);
  try { localStorage.setItem('yiwen-theme', dark ? 'dark' : 'light'); } catch {}
});
const portraitSwitch = document.querySelector('.portrait-switch');
portraitSwitch.addEventListener('click', () => {
  const showingCat = portraitSwitch.getAttribute('aria-pressed') !== 'true';
  portraitSwitch.setAttribute('aria-pressed', String(showingCat));
  portraitSwitch.setAttribute('aria-label', showingCat ? 'Show Yiwen’s portrait' : 'Meet Chocoliz, my cat');
});
portraitSwitch.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    portraitSwitch.setAttribute('aria-pressed', 'false');
    portraitSwitch.setAttribute('aria-label', 'Meet Chocoliz, my cat');
    portraitSwitch.blur();
  }
});
