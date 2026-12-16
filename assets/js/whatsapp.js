import { whatsapp, whatsappUrl } from './config.js';

for (const link of document.querySelectorAll('[data-whatsapp]')) {
  const message = whatsapp.messages[link.dataset.whatsapp];
  if (typeof message !== 'string') continue;
  link.href = whatsappUrl(message);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = false;
}

const whatsappLink = document.querySelector('.whatsapp-float');
const profile = document.querySelector('.footer-main a[href^="https://www.instagram.com/"]');

// Reuse the approved footer destination. No social embeds or tracking requests.
if (whatsappLink && profile) {
  const instagram = profile.cloneNode(false);
  instagram.className = 'instagram-float';
  instagram.setAttribute('aria-label', 'Instagram da Faísca (abre em nova aba)');
  instagram.target = '_blank';
  instagram.rel = 'noopener noreferrer';
  whatsappLink.after(instagram);
}

if (whatsappLink && 'IntersectionObserver' in window) {
  const cookie = document.querySelector('.cookie-float');
  const shortcuts = [whatsappLink, cookie, document.querySelector('.instagram-float')].filter(Boolean);
  const protectedAreas = document.querySelectorAll(
    '.header, .quote-grid, .garage-controls, .gallery-stage, ' +
    '.gallery-thumbnails, .delivery-grid, .footer, a, button, summary, input, textarea, select, ' +
    '.guide, .service-opening .section, .faq, .utility, .vehicle-info, .gallery-bar, .hero-promise, .hero-copy, .business .section-copy, ' +
    '.business ul, .flow li, .slice p, .section-copy, .gallery-note, h1, h2, h3'
  );
  // Independent hit areas keep WhatsApp available when only Instagram is obstructed.
  for (const floating of shortcuts) {
    const observers = [];

    function reserveTouchArea() {
      for (const observer of observers.splice(0)) observer.disconnect();
      floating.removeAttribute('data-obscured');
      const { top, right, bottom, left } = floating.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const margin = 4;
      // Try a second position above the lower left corner before hiding the cookie button.
      observePosition(0, 'data-obscured');
      if (floating === cookie) observePosition(80, 'data-upper-obscured');

      function observePosition(offset, attribute) {
        const insets = [top - offset, clientWidth - right, clientHeight - bottom + offset, left];
        const rootMargin = insets.map(inset => Math.min(0, Math.floor(margin - inset)) + 'px').join(' ');
        const collisions = new Set();

        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) collisions.add(entry.target);
            else collisions.delete(entry.target);
          }
          floating.toggleAttribute(attribute, collisions.size > 0);
        }, { rootMargin });

        observers.push(observer);
        for (const area of protectedAreas) {
          if (!shortcuts.includes(area) && !area.closest('.privacy-notice, .privacy-center')) observer.observe(area);
        }
      }
    }

    reserveTouchArea();
    window.addEventListener('resize', reserveTouchArea);
  }
}
