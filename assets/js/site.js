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
selectVehicle('moto');
selectFromHash();
window.addEventListener('hashchange', selectFromHash);

// Reopening the same fragment after switching tabs does not fire hashchange.
for (const link of document.querySelectorAll('.quick a:not([data-quote-vehicle])')) {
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
const mode = document.querySelector('#modalidade');
const fields = [
  ['Modalidade', mode],
  ['Cidade de origem', document.querySelector('#origem')],
  ['Cidade de destino', document.querySelector('#destino')],
  ['Endereço de coleta', document.querySelector('#coleta')],
  ['Endereço de entrega', document.querySelector('#entrega')],
  ['Peso aproximado', document.querySelector('#peso')],
  ['Dimensões aproximadas', document.querySelector('#dimensoes')],
  ['Data desejada', document.querySelector('#data-desejada')],
  ['Descrição da mercadoria', document.querySelector('#mercadoria')],
  ['Observações', document.querySelector('#observacoes')],
];

const summaryData = document.querySelector('#summary-data');
const summaryTitle = document.querySelector('#summary-title');
const placeholder = document.querySelector('#summary-placeholder');
const quoteStatus = document.querySelector('#quote-status');
const copyButton = document.querySelector('#copy-quote');
const whatsappButton = document.querySelector('#whatsapp-quote');
let summary = '';

function clearSummary() {
  if (!summary) return;

  summary = '';
  summaryData.replaceChildren();
  summaryData.hidden = true;
  placeholder.hidden = false;
  copyButton.hidden = true;
  whatsappButton.disabled = true;
  quoteStatus.textContent = 'Gere um novo resumo após editar os dados.';
}

// Only the public vehicle identifier may be supplied by a service page.
const initialMode = new URLSearchParams(location.search).get('modalidade');
if (tabs.some(tab => tab.dataset.vehicle === initialMode)) mode.value = initialMode;

for (const link of document.querySelectorAll('[data-quote-vehicle]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    mode.value = link.dataset.quoteVehicle;
    clearSummary();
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

function onEdit(event) {
  setError(event.target, false);
  clearSummary();
}
form.addEventListener('input', onEdit);
form.addEventListener('change', onEdit);

form.addEventListener('submit', event => {
  event.preventDefault();
  clearSummary();
  let firstError;
  for (const [, field] of fields) {
    const invalid = !field.validity.valid || (field.required && !field.value.trim());
    setError(field, invalid);
    if (invalid && !firstError) firstError = field;
  }
  if (firstError) {
    const group = firstError.closest('details');
    if (group) group.open = true;
    firstError.focus();
    return;
  }

  const entries = fields.map(([label, field]) => {
    let value = field.value.trim();
    if (field === mode) value = mode.selectedOptions[0].textContent;
    if (field.type === 'date') value = value.split('-').reverse().join('/');
    return [label, value];
  }).filter(([, value]) => value);

  summaryData.replaceChildren();
  for (const [label, value] of entries) {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    summaryData.append(term, description);
  }

  summary = [
    'Olá, Faísca Transporte Express!',
    'Gostaria de solicitar uma cotação pelo site.',
    entries.map(([label, value]) => label + ': ' + value).join('\n'),
    'Aguardo retorno sobre disponibilidade e orçamento. Obrigado!',
  ].join('\n\n');
  placeholder.hidden = true;
  summaryData.hidden = false;
  copyButton.hidden = false;
  whatsappButton.disabled = false;
  quoteStatus.textContent = 'Resumo pronto para revisão.';
  summaryTitle.focus();
});

copyButton.addEventListener('click', async () => {
  if (!summary) return;

  const text = summary;
  try {
    await navigator.clipboard.writeText(text);
    if (summary === text) quoteStatus.textContent = 'Resumo copiado.';
  } catch {
    if (summary !== text) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(summaryData);
    selection.removeAllRanges();
    selection.addRange(range);
    quoteStatus.textContent = 'Resumo selecionado. Use o comando de copiar do seu dispositivo.';
  }
});

whatsappButton.addEventListener('click', () => {
  if (summary) window.open(whatsappUrl(summary), '_blank', 'noopener,noreferrer');
});

document.querySelector('#quote-fallback').hidden = true;
document.querySelector('#quote-experience').hidden = false;
