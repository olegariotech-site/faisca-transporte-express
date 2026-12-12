import { skipIntro } from './privacy.js';

const intro = document.querySelector('.intro');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const sessionKey = 'faisca-thunder-seen';

function alreadyPresented() {
  try {
    if (sessionStorage.getItem(sessionKey)) return true;
    sessionStorage.setItem(sessionKey, '1');
  } catch {
    // The content and the opening also work with storage disabled.
  }
  return false;
}

if (!skipIntro && !location.hash && motion.matches && !alreadyPresented()) {
  const interaction = new AbortController();
  const options = { signal: interaction.signal, passive: true };
  const dismiss = () => {
    intro.hidden = true;
    interaction.abort();
    window.clearTimeout(cutoff);
  };

  // Guard missing animations, then time the same safety window from the first frame.
  let cutoff = window.setTimeout(dismiss, 2400);
  intro.addEventListener('animationstart', event => {
    if (event.target !== intro) return;
    window.clearTimeout(cutoff);
    cutoff = window.setTimeout(dismiss, 2400);
  }, options);
  window.addEventListener('wheel', dismiss, options);
  window.addEventListener('pointerdown', dismiss, options);
  window.addEventListener('keydown', dismiss, options);
  motion.addEventListener('change', dismiss, options);
  intro.addEventListener('animationend', event => {
    if (event.target === intro) dismiss();
  }, options);
  intro.hidden = false;
}
