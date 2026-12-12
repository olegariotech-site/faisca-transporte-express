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
if (whatsappLink && 'IntersectionObserver' in window) {
  const shortcuts = [whatsappLink];
  if (profile) {
    const instagram = profile.cloneNode(false);
    instagram.className = 'instagram-float';
    instagram.setAttribute('aria-label', 'Instagram da Faísca (abre em nova aba)');
    instagram.target = '_blank';
    instagram.rel = 'noopener noreferrer';
    whatsappLink.after(instagram);
    shortcuts.push(instagram);
  }

  const protectedAreas = document.querySelectorAll(
    '.header, .quote-grid, .garage-controls, .gallery-stage, ' +
    '.gallery-thumbnails, .delivery-grid, .footer, a, button, summary, input, textarea, select, ' +
    '.guide, .service-opening .section, .faq, .utility, .vehicle-info, .business .section-copy, ' +
    '.business ul, .flow li, .slice p, .section-copy, .gallery-note, h1, h2, h3'
  );
  // Independent hit areas keep WhatsApp available when only Instagram is obstructed.
  for (const floating of shortcuts) {
    let observer;

    function reserveTouchArea() {
      observer?.disconnect();
      const { top, right, bottom, left } = floating.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const margin = 4;
      const insets = [top, clientWidth - right, clientHeight - bottom, left];
      const rootMargin = insets.map(inset => Math.min(0, Math.floor(margin - inset)) + 'px').join(' ');
      const collisions = new Set();

      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) collisions.add(entry.target);
          else collisions.delete(entry.target);
        }
        floating.toggleAttribute('data-obscured', collisions.size > 0);
      }, { rootMargin });

      for (const area of protectedAreas) {
        if (!shortcuts.includes(area)) observer.observe(area);
      }
    }

    reserveTouchArea();
    window.addEventListener('resize', reserveTouchArea);
  }
}
