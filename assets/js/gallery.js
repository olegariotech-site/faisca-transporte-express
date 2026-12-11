const viewer = document.querySelector('.lightbox');
const image = viewer.querySelector('.lightbox-image');
const caption = document.querySelector('#lightbox-caption');
let currentItems = [];
let currentIndex = 0;
let opener;

function showImage(index) {
  currentIndex = (index + currentItems.length) % currentItems.length;
  const item = currentItems[currentIndex];
  const thumbnail = item.querySelector('img');
  image.src = item.href;
  image.alt = thumbnail.alt;
  const label = item.dataset.caption ?? item.textContent.trim();
  const category = item.dataset.simulation ?? (item.closest('.vehicle-gallery')
    ? 'Simulação de personalização visual'
    : 'Simulação ilustrativa');
  caption.textContent = `${label} · ${category} · ${currentIndex + 1}/${currentItems.length}`;
}

function openViewer(items, item, trigger) {
  currentItems = items;
  opener = trigger;
  showImage(items.indexOf(item));
  viewer.showModal();
}

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const items = [...gallery.querySelectorAll('[data-gallery-item]')];
  const stage = gallery.querySelector('[data-open-gallery]');
  let selected = items[0];

  gallery.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    if (link === stage || (!stage && items.includes(link))) {
      event.preventDefault();
      openViewer(items, link === stage ? selected : link, link);
    } else if (items.includes(link)) {
      event.preventDefault();
      selected.removeAttribute('aria-current');
      selected = link;
      selected.setAttribute('aria-current', 'true');
      stage.href = selected.href;
      const thumbnail = selected.querySelector('img');
      const stageImage = stage.querySelector('img');
      stageImage.src = thumbnail.src;
      stageImage.alt = thumbnail.alt;
    }
  });
}

viewer.querySelector('.lightbox-close').addEventListener('click', () => viewer.close());
viewer.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
viewer.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));

viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showImage(currentIndex - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(currentIndex + 1);
  }
});

viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
