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

// Reuse the existing destinations and keep the full navigation without scripts.
const footer = document.querySelector('.footer-main');
const mobileFooter = matchMedia('(max-width: 730px)');
const shortcuts = document.createElement('div');
shortcuts.className = 'footer-shortcuts';
for (const [selector, label] of [
  ['[data-whatsapp]', 'WhatsApp'],
  ['[href^="https://www.instagram.com/"]', 'Instagram'],
  ['[href$="#cotacao"]', 'Cotação'],
]) {
  const link = footer.querySelector(selector).cloneNode(false);
  link.textContent = label;
  shortcuts.append(link);
}
footer.querySelector('.brand').after(shortcuts);

function layoutFooter() {
  for (const group of footer.querySelectorAll('nav')) {
    const details = group.querySelector('details');
    if (mobileFooter.matches && !details) {
      const menu = document.createElement('details');
      const summary = document.createElement('summary');
      summary.append(group.querySelector('strong'));
      menu.append(summary, ...group.children);
      group.replaceChildren(menu);
    } else if (!mobileFooter.matches && details) {
      group.replaceChildren(details.querySelector('strong'), ...details.querySelectorAll('a'));
    }
  }
}
layoutFooter();
mobileFooter.addEventListener('change', layoutFooter);
