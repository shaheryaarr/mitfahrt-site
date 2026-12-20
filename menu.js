const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('main-nav');
const mobileLayout = matchMedia('(max-width: 1080px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
mobileLayout.addEventListener('change', () => setMenu(false));
window.addEventListener('pageshow', () => setMenu(false));
