import { whatsapp, whatsappUrl } from './config.js';

for (const link of document.querySelectorAll('[data-whatsapp]')) {
  const message = whatsapp.messages[link.dataset.whatsapp];
  if (typeof message !== 'string') continue;
  link.href = whatsappUrl(message);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = false;
}

const floating = document.querySelector('.whatsapp-float');

// Keep the shortcut out of the way when its fixed position intersects a control.
if (floating && 'IntersectionObserver' in window) {
  const protectedAreas = document.querySelectorAll(
    '.header, .hero-caption, .quote-grid, .garage-controls, .gallery-stage, ' +
    '.gallery-thumbnails, .delivery-grid, .footer, a, button, summary, input, textarea, select, figcaption, ' +
    '.guide, .service-opening .section, .faq, .utility, .vehicle-info, .business .section-copy'
  );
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
      if (area !== floating) observer.observe(area);
    }
  }

  reserveTouchArea();
  window.addEventListener('resize', reserveTouchArea);
}
