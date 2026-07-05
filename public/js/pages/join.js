'use strict';

import { api } from '../api.js';
import { SITE_CONFIG } from '../site.config.js';

function waitForTurnstile() {
  return new Promise((resolve) => {
    if (window.turnstile) return resolve(window.turnstile);
    const interval = setInterval(() => {
      if (window.turnstile) {
        clearInterval(interval);
        resolve(window.turnstile);
      }
    }, 100);
  });
}

const STATES = [
  ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],
  ['CA','California'],['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],
  ['DC','District of Columbia'],['FL','Florida'],['GA','Georgia'],['HI','Hawaii'],
  ['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],['KS','Kansas'],
  ['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],
  ['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],
  ['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],
  ['NH','New Hampshire'],['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],
  ['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],['OK','Oklahoma'],
  ['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],
  ['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],
  ['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],
  ['WI','Wisconsin'],['WY','Wyoming'],['PR','Puerto Rico'],
];

const stateOptions = STATES.map(([code, name]) =>
  `<option value="${code}">${name}</option>`
).join('');

export async function renderJoin(root, deviceId) {
  // If already joined, bounce home
  const status = await api.status(deviceId).catch(() => null);
  if (status && status.joined) {
    location.hash = '';
    return;
  }

  const { joinPage } = SITE_CONFIG.content;

  root.innerHTML = `
    <style>
      .join-wrap {
        max-width: 520px;
        margin: 0 auto;
        padding: 2.5rem 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }
      .back-link {
        color: var(--muted);
        text-decoration: none;
        font-size: 0.88rem;
      }
      .back-link:hover { color: var(--text); }

      .join-wrap h1 { font-size: 1.5rem; }
      .join-wrap p  { color: var(--muted); line-height: 1.6; font-size: 0.92rem; }

      .amendment-box {
        background: var(--surface);
        border: 1px solid #16a34a;
        border-radius: var(--radius);
        padding: 1.1rem 1.25rem;
        font-size: 0.92rem;
        line-height: 1.7;
        color: #86efac;
      }

      .check-row {
        display: flex;
        gap: 0.75rem;
        align-items: flex-start;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 1rem 1.25rem;
        cursor: pointer;
      }
      .check-row input[type=checkbox] {
        margin-top: 0.2rem;
        width: 1.1rem;
        height: 1.1rem;
        accent-color: var(--green);
        cursor: pointer;
        flex-shrink: 0;
      }
      .check-row label { cursor: pointer; font-size: 0.92rem; line-height: 1.5; }

      .state-row { display: flex; flex-direction: column; gap: 0.5rem; }
      .state-row label { font-size: 0.85rem; color: var(--muted); }
      .state-row select {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 8px;
        color: var(--text);
        padding: 0.6rem 0.75rem;
        font-size: 0.95rem;
        width: 100%;
        cursor: pointer;
      }
      .state-row select:focus { outline: 2px solid var(--green); }

      .btn-confirm {
        padding: 0.9rem;
        border-radius: 9999px;
        border: none;
        background: var(--red);
        color: #fff;
        font-size: 1.05rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.2s, transform 0.1s;
        opacity: 0.5;
      }
      .btn-confirm:enabled         { opacity: 1; }
      .btn-confirm:enabled:hover   { background: #b91c1c; }
      .btn-confirm:enabled:active  { transform: scale(0.97); }

      .turnstile-wrap { display: flex; justify-content: center; }

      .error-msg { color: #fca5a5; font-size: 0.88rem; }
    </style>

    <div class="join-wrap">
      <a href="#" class="back-link">← Back</a>

      <div>
        <h1>${joinPage.heading}</h1>
        <p>${joinPage.intro}</p>
      </div>

      <div class="amendment-box">
        ${SITE_CONFIG.amendment.proposedText}
      </div>

      <label class="check-row">
        <input type="checkbox" id="chk-agree">
        <span id="chk-label">${joinPage.checkboxLabel}</span>
      </label>

      <div class="state-row">
        <label for="sel-state">Your state (optional — helps show regional support)</label>
        <select id="sel-state">
          <option value="">— Skip —</option>
          ${stateOptions}
        </select>
      </div>

      <div id="turnstile-widget" class="turnstile-wrap"></div>

      <button id="btn-confirm" class="btn-confirm" disabled>${joinPage.buttonText}</button>
      <p id="err-msg" class="error-msg" style="display:none"></p>
    </div>
  `;

  const chk = document.getElementById('chk-agree');
  const btn = document.getElementById('btn-confirm');
  const err = document.getElementById('err-msg');

  let turnstileToken = null;

  function updateButtonState() {
    btn.disabled = !(chk.checked && turnstileToken);
  }

  chk.addEventListener('change', updateButtonState);

  waitForTurnstile().then((turnstile) => {
    turnstile.render('#turnstile-widget', {
      sitekey: SITE_CONFIG.turnstile.siteKey,
      action:  SITE_CONFIG.turnstile.action,
      callback: (token) => {
        turnstileToken = token;
        updateButtonState();
      },
      'expired-callback': () => {
        turnstileToken = null;
        updateButtonState();
      },
      'error-callback': () => {
        turnstileToken = null;
        updateButtonState();
      },
    });
  });

  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Saving…';
    err.style.display = 'none';

    const state = document.getElementById('sel-state').value || null;

    try {
      await api.join(deviceId, state, turnstileToken);
      location.hash = '';
    } catch (e) {
      err.textContent = e.message || 'Something went wrong. Please try again.';
      err.style.display = 'block';
      btn.disabled = false;
      btn.textContent = joinPage.buttonText;
    }
  });
}
