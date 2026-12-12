// Bump the format when the notice or the set of functional choices changes.
const key = 'faisca-privacy-v1';
function readChoice() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

let choice = readChoice();
export const skipIntro = choice === 'skip-intro';

// Static content only. Neither stored values nor quote fields enter this markup.
const policy = document.querySelector('.privacy-links a[href$="#cookies"]');
document.body.insertAdjacentHTML('beforeend', `
  <aside class="privacy-notice" aria-labelledby="notice-title" hidden>
    <strong id="notice-title">Sua privacidade</strong>
    <p>Usamos o navegador para lembrar a abertura e suas preferências. Sem cookies de rastreamento.</p>
    <div>
      <button type="button" data-privacy-open aria-haspopup="dialog">Preferências</button>
      <button type="button" class="button primary" id="notice-ok">Entendi</button>
    </div>
  </aside>
  <button type="button" class="cookie-float" data-privacy-open aria-haspopup="dialog" aria-label="Cookies e preferências de privacidade">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path stroke-linejoin="round" d="M21 12a9 9 0 1 1-9-9 5 5 0 0 0 5 5 4 4 0 0 0 4 4Z"/>
      <path stroke-linecap="round" stroke-width="3" d="M8 10h0m6 5h0m-6 1h0"/>
    </svg>
  </button>
  <dialog class="privacy-center" aria-labelledby="privacy-title">
    <div class="privacy-head">
      <h2 id="privacy-title">Central de privacidade</h2>
      <button type="button" aria-label="Fechar central de privacidade" autofocus>×</button>
    </div>
    <p>Este site não usa cookies, anúncios, pixels ou ferramentas de análise.</p>
    <p>A abertura aparece uma vez por aba. Você pode desativá-la nas próximas visitas. A redução de movimento do dispositivo sempre tem prioridade.</p>
    <label><input type="checkbox" id="skip-intro"> Pular a animação de abertura</label>
    <p>Salvamos a escolha neste navegador. Nenhum dado da cotação é armazenado com ela.</p>
    <a class="text-link">Política de cookies</a>
    <div class="privacy-actions">
      <button type="button" class="button primary" id="save-privacy">Salvar preferências</button>
      <button type="button" class="button secondary" id="reset-privacy">Apagar preferência</button>
    </div>
    <p role="status"></p>
  </dialog>
`);

const dialog = document.querySelector('.privacy-center');
const notice = document.querySelector('.privacy-notice');
const shortcut = document.querySelector('.cookie-float');
const skip = dialog.querySelector('input');
const reset = dialog.querySelector('#reset-privacy');
const status = dialog.querySelector('[role="status"]');
const policyLink = dialog.querySelector('a');
policyLink.href = policy.href;
policyLink.addEventListener('click', () => dialog.close());
dialog.querySelector('.privacy-head button').addEventListener('click', () => dialog.close());

function focusShortcut() {
  const target = getComputedStyle(shortcut).visibility === 'visible' ? shortcut : document.querySelector('.skip');
  target?.focus({ preventScroll: true });
}

let opener;
dialog.addEventListener('close', () => {
  if (opener && !opener.getClientRects().length) focusShortcut();
});

function showPreferences(event) {
  opener = event?.currentTarget ?? shortcut;
  opener.focus({ preventScroll: true });
  skip.checked = choice === 'skip-intro';
  reset.hidden = !choice;
  status.textContent = '';
  dialog.showModal();
}

for (const trigger of document.querySelectorAll('[data-privacy-open]')) {
  trigger.hidden = false;
  trigger.addEventListener('click', showPreferences);
}

function update(next) {
  let saved = false;
  try {
    if (next === null) localStorage.removeItem(key);
    else localStorage.setItem(key, next);
    saved = readChoice() === next;
  } catch {
    // Storage can be blocked even when the page itself is available.
  }
  choice = next;
  const fromNotice = notice.contains(document.activeElement);
  notice.hidden = true;
  if (fromNotice) focusShortcut();
  if (!dialog.open && !saved) showPreferences();
  reset.hidden = !choice;
  if (!saved) {
    status.textContent = 'O navegador bloqueou a alteração. Ela vale apenas nesta página.';
  } else if (next === null) {
    skip.checked = false;
    status.textContent = 'Preferência apagada. O aviso voltará na próxima visita.';
    skip.focus();
  } else if (dialog.open) {
    dialog.close();
  }
}

notice.querySelector('#notice-ok').addEventListener('click', () => update('standard'));
dialog.querySelector('#save-privacy').addEventListener('click', () => update(skip.checked ? 'skip-intro' : 'standard'));
reset.addEventListener('click', () => update(null));

if (!['skip-intro', 'standard'].includes(choice) && !location.hash) {
  notice.hidden = false;
  // Scrolling frees the screen without recording an acknowledgement.
  window.addEventListener('scroll', () => {
    if (!notice.matches(':focus-within') && !dialog.open) notice.hidden = true;
  }, { passive: true, once: true });
}
