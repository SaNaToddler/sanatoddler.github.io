(() => {
  'use strict';

  const passKey = 'sana-welcome-book-pass';
  const orderKey = 'sana-next-addition-order';
  const enabledKey = 'sana-addition-lock-enabled';
  let enabled = false;
  let dialog, question, input, error, proceed, total;
  let twoDigitsFirst = true;

  function finish(accepted) {
    const action = proceed;
    proceed = null;
    dialog.close();
    if (accepted) action();
  }

  function createDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'sana-parent-check';
    dialog.setAttribute('aria-labelledby', 'parent-check-title');
    dialog.setAttribute('aria-describedby', 'parent-check-instruction');
    dialog.innerHTML = [
      '<form>',
      '<h2 id="parent-check-title">Grown-up check</h2>',
      '<p id="parent-check-instruction"></p>',
      '<label for="parent-check-answer"></label>',
      '<div class="parent-check-answer-field"><span aria-hidden="true" class="parent-check-equals">=</span><input id="parent-check-answer" type="text" inputmode="numeric" maxlength="2" autocomplete="off" autofocus aria-describedby="parent-check-error"></div>',
      '<p id="parent-check-error" role="status"></p>',
      '<div class="parent-check-actions">',
      '<button type="button">Cancel</button>',
      '<button type="submit">Continue</button>',
      '</div></form>'
    ].join('');
    document.body.append(dialog);
    question = dialog.querySelector('label');
    input = dialog.querySelector('input');
    error = dialog.querySelector('#parent-check-error');
    dialog.querySelector('button[type="button"]').addEventListener('click', () => finish(false));
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      finish(false);
    });
    dialog.addEventListener('submit', event => {
      event.preventDefault();
      const answer = input.value.trim();
      if (/^\d{1,2}$/.test(answer) && Number(answer) === total) {
        finish(true);
        return;
      }
      error.textContent = 'That answer didn’t match. Please try again.';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      input.select();
    });
    input.addEventListener('input', () => {
      error.textContent = '';
      input.removeAttribute('aria-invalid');
    });
  }

  function isEnabled() {
    try { enabled = localStorage.getItem(enabledKey) === 'true'; } catch {}
    return enabled;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try { localStorage.setItem(enabledKey, String(enabled)); } catch {}
    if (!enabled) { try { sessionStorage.removeItem(passKey); } catch {} }
  }

  function ask(instruction, onSuccess) {
    if (!isEnabled()) { onSuccess(); return; }
    if (dialog?.open) return;
    if (!dialog) createDialog();
    let sum = 11 + Math.floor(Math.random() * 40);
    if (sum === total) sum = sum === 50 ? 11 : sum + 1;
    total = sum;
    const singleDigit = 1 + Math.floor(Math.random() * Math.min(9, total - 10));
    const twoDigits = total - singleDigit;
    try {
      const savedOrder = sessionStorage.getItem(orderKey);
      if (savedOrder !== null) twoDigitsFirst = savedOrder === 'two-first';
      sessionStorage.setItem(orderKey, twoDigitsFirst ? 'one-first' : 'two-first');
    } catch {
      // Keep alternating within this page if storage is unavailable.
    }
    const paddedDigit = String(singleDigit).padStart(2, '0');
    const [left, right] = twoDigitsFirst ? [twoDigits, paddedDigit] : [paddedDigit, twoDigits];
    twoDigitsFirst = !twoDigitsFirst;
    question.textContent = 'What is ' + left + ' + ' + right;
    dialog.querySelector('#parent-check-instruction').textContent = instruction;
    input.value = '';
    input.removeAttribute('aria-invalid');
    error.textContent = '';
    proceed = onSuccess;
    dialog.showModal();
  }

  function goToShelf(href) {
    const url = new URL(href);
    if (!isEnabled()) { location.assign(url.href); return; }
    try {
      const nonce = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
      sessionStorage.setItem(passKey, JSON.stringify({nonce, expires: Date.now() + 120000}));
      url.hash = 'sana-welcome=' + nonce;
    } catch {
      // The shelf still opens when session storage is unavailable.
    }
    location.assign(url.href);
  }

  function takeWelcomePass() {
    const prefix = '#sana-welcome=';
    if (!location.hash.startsWith(prefix)) return false;
    const nonce = location.hash.slice(prefix.length);
    try {
      history.replaceState(history.state, '', location.pathname + location.search);
      const pass = JSON.parse(sessionStorage.getItem(passKey));
      sessionStorage.removeItem(passKey);
      return isEnabled() && pass?.nonce === nonce && Date.now() < pass.expires;
    } catch {
      return false;
    }
  }

  window.SaNaParentCheck = {ask, goToShelf, takeWelcomePass, isEnabled, setEnabled};
})();
