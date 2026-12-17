import { whatsappUrl } from './config.js';

import './gallery.js';
import './navigation.js';
import './intro.js';

const tabs = [...document.querySelectorAll('[data-vehicle]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const garageControls = document.querySelector('.garage-controls');

function selectVehicle(id) {
  for (const tab of tabs) {
    const selected = tab.dataset.vehicle === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }

  for (const panel of panels) {
    panel.hidden = panel.id !== id;
  }
}

garageControls.setAttribute('role', 'tablist');
for (const tab of tabs) {
  const panel = document.getElementById(tab.dataset.vehicle);
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', event => {
    event.preventDefault();
    selectVehicle(panel.id);
  });
  tab.addEventListener('keydown', event => {
    const index = tabs.indexOf(tab);
    const targets = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;

    event.preventDefault();
    const next = tabs[targets[event.key]];
    selectVehicle(next.dataset.vehicle);
    next.focus();
  });
}

function selectFromHash() {
  const tab = tabs.find(item => '#' + item.dataset.vehicle === location.hash);
  if (tab) {
    selectVehicle(tab.dataset.vehicle);
    garageControls.scrollIntoView({ block: 'start' });
  }
}
const initialMode = new URLSearchParams(location.search).get('modalidade');
selectVehicle(tabs.some(tab => tab.dataset.vehicle === initialMode) ? initialMode : 'moto');
selectFromHash();
window.addEventListener('hashchange', selectFromHash);

// Reopening the same fragment after switching tabs does not fire hashchange.
for (const link of document.querySelectorAll('.quick a, .footer-main a')) {
  if (!tabs.some(tab => tab.hash === link.hash)) continue;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    selectFromHash();
    garageControls.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
  });
}

const flow = document.querySelector('.flow ol');
if (flow && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const pulse = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    flow.classList.add('energized');
    pulse.disconnect();
  }, { threshold: .2 });
  pulse.observe(flow);
}

const form = document.querySelector('#quote-form');
const fields = [...form.querySelectorAll('input, textarea')];
const context = document.querySelector('#quote-context');
const defaultContext = context.textContent;
let service = '';

// Only a named service link can add context. Never echo arbitrary query text.
function setService(id) {
  service = tabs.find(tab => tab.dataset.vehicle === id)?.textContent.trim() || '';
  context.textContent = service ? 'Cotação · ' + service : defaultContext;
}

if (location.hash === '#cotacao') setService(initialMode);
for (const link of document.querySelectorAll('a[href="#cotacao"]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setService(link.dataset.quoteVehicle);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    document.querySelector('#quote-title').focus({ preventScroll: true });
    document.querySelector('#cotacao').scrollIntoView();
  });
}

function setError(field, invalid) {
  const hint = document.getElementById('erro-' + field.id);
  if (!hint) return;
  hint.hidden = !invalid;
  if (invalid) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

form.addEventListener('input', event => setError(event.target, false));

form.addEventListener('submit', event => {
  event.preventDefault();
  let firstError;
  const lines = [];
  for (const field of fields) {
    const value = field.value.trim();
    const invalid = !field.validity.valid || (field.required && !value);
    setError(field, invalid);
    if (invalid && !firstError) firstError = field;
    if (value) {
      const label = field.labels[0].firstChild.textContent.trim();
      lines.push(label + ': ' + value);
    }
  }
  if (firstError) {
    firstError.focus();
    return;
  }

  const message = [
    'Olá, Faísca Transporte Express!',
    service ? 'Gostaria de solicitar uma cotação para ' + service + '.' : 'Gostaria de solicitar uma cotação de transporte.',
    lines.join('\n'),
    'Por favor, informem o valor e a disponibilidade. Agradeço o atendimento!',
  ].join('\n\n');
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
});

document.querySelector('#quote-fallback').hidden = true;
document.querySelector('#quote-experience').hidden = false;
