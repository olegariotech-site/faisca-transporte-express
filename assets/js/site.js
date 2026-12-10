import { whatsapp } from './config.js';

import './gallery.js';

const intro = document.querySelector('.intro');
if (!location.hash && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const art = intro.querySelector('img');
  const interaction = new AbortController();
  const options = { signal: interaction.signal, once: true, passive: true };
  const dismiss = () => {
    intro.hidden = true;
    interaction.abort();
  };

  window.addEventListener('pointerdown', dismiss, options);
  window.addEventListener('keydown', dismiss, options);
  const cutoff = window.setTimeout(dismiss, 1100);
  art.fetchPriority = 'low';
  art.addEventListener('load', () => {
    if (interaction.signal.aborted) return;
    window.clearTimeout(cutoff);
    intro.hidden = false;
    window.setTimeout(dismiss, 1950);
  }, { once: true });
  art.src = art.dataset.src;
}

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
  if (tab) selectVehicle(tab.dataset.vehicle);
}
selectVehicle('moto');
selectFromHash();
window.addEventListener('hashchange', selectFromHash);

const form = document.querySelector('#quote-form');
const mode = document.querySelector('#modalidade');
const fields = [
  ['Cidade de origem', document.querySelector('#origem')],
  ['Cidade de destino', document.querySelector('#destino')],
  ['Modalidade', mode],
  ['Descrição da mercadoria', document.querySelector('#mercadoria')],
  ['Data desejada', document.querySelector('#data-desejada')],
  ['Observações', document.querySelector('#observacoes')],
];

const summaryData = document.querySelector('#summary-data');
const summaryTitle = document.querySelector('#summary-title');
const placeholder = document.querySelector('#summary-placeholder');
const quoteStatus = document.querySelector('#quote-status');
const copyButton = document.querySelector('#copy-quote');
const whatsappButton = document.querySelector('#whatsapp-quote');
const whatsappNote = document.querySelector('#whatsapp-note');
const whatsappReady = whatsapp.enabled && /^[1-9]\d{7,14}$/.test(whatsapp.number);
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

form.addEventListener('input', event => {
  event.target.setCustomValidity('');
  clearSummary();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const blank = fields.find(([, field]) => field.required && !field.value.trim());
  if (blank) {
    blank[1].setCustomValidity('Preencha este campo.');
    form.reportValidity();
    return;
  }

  const entries = fields.map(([label, field]) => {
    let value = field.value.trim();
    if (field === mode) value = mode.selectedOptions[0].textContent;
    if (field.type === 'date') value = value.split('-').reverse().join('/');
    return [label, value || 'Sem observações'];
  });

  summaryData.replaceChildren();
  for (const [label, value] of entries) {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    summaryData.append(term, description);
  }

  summary = ['Solicitação de cotação — Faísca Transporte Express',
    ...entries.map(([label, value]) => label + ': ' + value)].join('\n');
  placeholder.hidden = true;
  summaryData.hidden = false;
  copyButton.hidden = false;
  whatsappButton.disabled = !whatsappReady;
  quoteStatus.textContent = 'Resumo pronto para revisar e copiar.';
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

if (whatsappReady) {
  whatsappNote.textContent = 'Confira seu resumo antes de abrir o WhatsApp.';
  whatsappButton.addEventListener('click', () => {
    if (!summary) return;

    const url = new URL('https://wa.me/' + whatsapp.number);
    url.searchParams.set('text', summary);
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

document.querySelector('#quote-fallback').hidden = true;
document.querySelector('#quote-experience').hidden = false;
