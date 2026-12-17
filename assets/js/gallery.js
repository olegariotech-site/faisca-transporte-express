const viewer = document.querySelector('.lightbox');
const image = viewer.querySelector('.lightbox-image');
const caption = document.querySelector('#lightbox-caption');
let currentItems = [];
let currentIndex = 0;
let opener;

function showImage(index) {
  currentIndex = (index + currentItems.length) % currentItems.length;
  const item = currentItems[currentIndex];
  image.src = item.href;
  image.alt = item.querySelector('img').alt;
  caption.textContent = `${item.dataset.caption} · ${currentIndex + 1}/${currentItems.length}`;
}

function openViewer(items, item, trigger) {
  currentItems = items;
  opener = trigger;
  showImage(items.indexOf(item));
  viewer.showModal();
}

// Leave vertical scrolling, taps and pinch zoom to the browser.
function watchSwipes(surface, step) {
  let start;
  surface.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  surface.addEventListener('touchcancel', () => { start = null; });
  surface.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 42 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    if (event.cancelable) event.preventDefault();
    step(dx < 0 ? 1 : -1);
  }, { passive: false });
}

function watchKeys(surface, move) {
  surface.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const steps = { ArrowLeft: -1, ArrowRight: 1, Home: 'first', End: 'last' };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    move(steps[event.key]);
  });
}

function nextIndex(index, step, count) {
  if (step === 'first') return 0;
  if (step === 'last') return count - 1;
  return (index + step + count) % count;
}

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const items = [...gallery.querySelectorAll('[data-gallery-item]')];
  const stage = gallery.querySelector('[data-open-gallery]');
  let selected = items[0];

  function select(item) {
    const thumbnail = item.querySelector('img');
    const stageImage = stage.querySelector('img');
    selected.removeAttribute('aria-current');
    selected = item;
    selected.setAttribute('aria-current', 'true');
    stage.href = item.href;
    stageImage.src = thumbnail.src;
    stageImage.alt = thumbnail.alt;
    const index = items.indexOf(item);
    gallery.querySelector('.gallery-count').textContent =
      String(index + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    gallery.querySelector('.gallery-caption').textContent = item.dataset.caption;
    gallery.style.setProperty('--progress', (index + 1) / items.length);
    // Only scroll the filmstrip. Changing photos must not move the page.
    const strip = item.parentElement;
    const frame = strip.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    if (rect.left < frame.left || rect.right > frame.right) {
      strip.scrollLeft += rect.left - frame.left - (frame.width - rect.width) / 2;
    }
  }

  if (stage) {
    const bar = gallery.querySelector('.gallery-bar');
    const step = delta => select(items[nextIndex(items.indexOf(selected), delta, items.length)]);
    for (const button of bar.querySelectorAll('[data-step]')) {
      button.addEventListener('click', () => step(Number(button.dataset.step)));
    }
    watchSwipes(stage, step);
    watchKeys(gallery, delta => {
      const focused = items.indexOf(document.activeElement);
      if (focused < 0) return step(delta);
      select(items[nextIndex(focused, delta, items.length)]);
      selected.focus({ preventScroll: true });
    });
    select(selected);
    bar.hidden = false;
  }

  gallery.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link === stage || (!stage && items.includes(link))) {
      event.preventDefault();
      openViewer(items, link === stage ? selected : link, link);
    } else if (items.includes(link)) {
      event.preventDefault();
      select(link);
    }
  });

  if (stage) {
    stage.addEventListener('gallery-return', () => select(items[currentIndex]));
  }
}

viewer.querySelector('.lightbox-close').addEventListener('click', () => viewer.close());
viewer.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
viewer.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
watchKeys(viewer, step => showImage(nextIndex(currentIndex, step, currentItems.length)));
watchSwipes(image, step => showImage(currentIndex + step));
viewer.addEventListener('close', () => {
  opener.dispatchEvent(new Event('gallery-return'));
  opener.focus({ preventScroll: true });
});
