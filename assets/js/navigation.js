import './privacy.js';
import './whatsapp.js';

const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById(toggle.getAttribute('aria-controls'));
const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');

toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
});
nav.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
  closeMenu();
  toggle.focus();
});
for (const type of ['pointerdown', 'focusin']) {
  document.addEventListener(type, event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
}
toggle.hidden = false;
