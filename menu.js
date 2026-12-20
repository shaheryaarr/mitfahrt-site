const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('main-nav');
const mobileLayout = matchMedia('(max-width: 1080px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  document.querySelectorAll('main, footer, .mobile-bar').forEach(el => { el.inert = open; });
  if (open) menu.querySelector('.menu-links').scrollTop = 0;
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
document.addEventListener('click', (event) => {
  if (menu.classList.contains('is-open') && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
mobileLayout.addEventListener('change', () => setMenu(false));
window.addEventListener('pageshow', () => setMenu(false));
