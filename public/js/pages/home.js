'use strict';

import { api } from '../api.js';
import { renderGauge } from '../components/gauge.js';
import { renderStateBar } from '../components/statemap.js';
import { SITE_CONFIG } from '../site.config.js';

function renderSyllogismLines(lines) {
  return lines.map(({ subject, verbType, object }) =>
    `<p>${subject} <em class="${verbType}">${verbType === 'is' ? 'is' : 'is not'}</em> ${object}.</p>`
  ).join('');
}

export async function renderHome(root, deviceId) {
  const { mission, amendment, ratification, syllogism, content } = SITE_CONFIG;

  root.innerHTML = `
    <style>
      header {
        padding: 1.5rem 1rem 0.5rem;
        text-align: center;
        border-bottom: 1px solid var(--border);
      }
      header h1 { font-size: clamp(1.4rem, 5vw, 2rem); letter-spacing: -0.02em; }
      header p  { color: var(--muted); font-size: 0.9rem; margin-top: 0.25rem; }

      .gauge-wrap {
        display: flex; flex-direction: column; align-items: center;
        padding: 2rem 1rem 1rem;
      }
      .gauge-svg  { width: min(280px, 80vw); }
      .gauge-center {
        display: flex; flex-direction: column; align-items: center;
        margin-top: -0.5rem;
      }
      .gauge-pct   { font-size: clamp(2rem, 8vw, 3rem); font-weight: 700; line-height: 1; }
      .gauge-count { color: var(--muted); font-size: 0.8rem; margin-top: 0.25rem; }
      .gauge-label { margin-top: 0.75rem; font-size: 0.95rem; font-style: italic; }

      .cta-wrap { padding: 1rem; text-align: center; }
      .btn-in {
        display: inline-block;
        padding: 0.85rem 2.5rem;
        border-radius: 9999px;
        font-size: 1.1rem;
        font-weight: 700;
        cursor: pointer;
        border: none;
        background: var(--red);
        color: #fff;
        transition: background 0.2s, transform 0.1s;
      }
      .btn-in:hover  { background: #b91c1c; }
      .btn-in:active { transform: scale(0.97); }
      .btn-in.joined {
        background: var(--green);
        cursor: default;
      }
      .btn-in.joined:hover { background: var(--green); }

      .amendment-section {
        max-width: 640px;
        margin: 0 auto;
        padding: 2rem 1.25rem;
      }
      .amendment-section h2 {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 1rem;
      }
      .amendment-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 1.25rem;
        margin-bottom: 1rem;
        line-height: 1.7;
        font-size: 0.95rem;
      }
      .amendment-card mark {
        background: rgba(220,38,38,0.2);
        color: #fca5a5;
        border-radius: 3px;
        padding: 0 2px;
      }
      .amendment-card.proposed mark {
        display: none;
      }
      .amendment-tag {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
        margin-bottom: 0.6rem;
      }
      .tag-current  { background: rgba(220,38,38,0.15); color: #fca5a5; }
      .tag-proposed { background: rgba(22,163,74,0.15);  color: #86efac; }

      .explainer {
        max-width: 640px;
        margin: 0 auto;
        padding: 0 1.25rem 2.5rem;
        color: var(--muted);
        font-size: 0.88rem;
        line-height: 1.7;
      }
      .explainer a { color: #93c5fd; }

      .syllogism {
        max-width: 640px;
        margin: 0 auto;
        padding: 0 1.25rem 0.5rem;
        text-align: center;
      }
      .syllogism p {
        font-size: clamp(1rem, 3.5vw, 1.2rem);
        line-height: 2;
        letter-spacing: -0.01em;
      }
      .syllogism p em {
        font-style: normal;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 0.05em 0.45em;
        border-radius: 5px;
      }
      .syllogism p em.is {
        background: var(--green);
        color: #062910;
      }
      .syllogism p em.is-not {
        background: var(--red);
        color: #2b0505;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 3px;
      }
      .syllogism .tagline {
        font-size: clamp(1.1rem, 4vw, 1.4rem);
        font-weight: 700;
        color: var(--red);
        letter-spacing: -0.02em;
        margin-top: 0.25rem;
      }

      .process-section {
        max-width: 640px;
        margin: 0 auto;
        padding: 0 1.25rem 2.5rem;
      }
      .process-section h2 {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 1rem;
      }
      .process-steps {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .process-step {
        display: grid;
        grid-template-columns: 2.5rem 1fr;
        gap: 0.75rem;
        align-items: start;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 1rem 1.1rem;
      }
      .step-num {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--muted);
        line-height: 1.3;
      }
      .step-body strong { color: var(--text); font-size: 0.9rem; }
      .step-body p { color: var(--muted); font-size: 0.82rem; line-height: 1.6; margin-top: 0.2rem; }
      .step-body .step-bar {
        font-size: 0.75rem;
        display: inline-block;
        margin-top: 0.4rem;
        padding: 0.15rem 0.5rem;
        border-radius: 4px;
        background: rgba(220,38,38,0.12);
        color: #fca5a5;
        font-weight: 600;
      }

      .state-section {
        max-width: 640px;
        margin: 0 auto;
        padding: 0 1.25rem 3rem;
      }
      .state-section h2 {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 0.25rem;
      }
      .state-section .state-sub {
        font-size: 0.8rem;
        color: var(--muted);
        margin-bottom: 1rem;
        opacity: 0.7;
      }

      footer {
        text-align: center;
        padding: 1.25rem 1.5rem 1.5rem;
        color: var(--muted);
        font-size: 0.78rem;
        border-top: 1px solid var(--border);
      }
      .servicemark {
        font-size: 0.68rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--muted);
        opacity: 0.8;
        margin-bottom: 0.6rem;
      }
      .share-btn {
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        color: inherit;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 0.3em;
        vertical-align: middle;
      }
      .share-btn:hover { color: var(--text); }
      .share-btn svg { flex-shrink: 0; }
    </style>

    <header>
      <h1>${mission.title}</h1>
      <p>${mission.tagline}</p>
    </header>

    <div id="gauge-slot"><div class="loading">Loading…</div></div>

    <div class="cta-wrap">
      <button id="btn-join" class="btn-in" disabled>…</button>
    </div>

    <div class="syllogism">
      ${renderSyllogismLines(syllogism.lines)}
      <p class="tagline">${syllogism.tagline}</p>
    </div>

    <div class="amendment-section">
      <h2>What we're asking</h2>
      <div class="amendment-card">
        <span class="amendment-tag tag-current">Current — 13th Amendment</span><br>
        ${amendment.currentHtml}
      </div>
      <div class="amendment-card proposed">
        <span class="amendment-tag tag-proposed">Proposed change</span><br>
        ${amendment.proposedText}
      </div>
    </div>

    <div class="explainer">
      <p>The highlighted clause — <em>${amendment.exceptionClause}</em> — was added in 1865 and has permitted forced prison labor ever since. Thirteen words. We think they should go.</p>
      <p style="margin-top:0.75rem">By clicking <strong>I'm In</strong>, you're adding your voice to a public count of people who agree. No account. No email. No data beyond your anonymous device and, optionally, your state.</p>
      <p style="margin-top:0.75rem">The gauge above shows the percentage of estimated US smartphone users who have joined. <strong>${Math.round(ratification.threshold * 100)}% is not an arbitrary goal — it is the constitutional bar for ratification.</strong> When we reach it, no politician can claim the public doesn't want this.</p>
    </div>

    <div class="process-section">
      <h2>How a constitutional amendment actually happens</h2>
      <div class="process-steps">
        <div class="process-step">
          <div class="step-num">1</div>
          <div class="step-body">
            <strong>Proposal — Congress or the States</strong>
            <p>Either two-thirds of both the Senate and House vote to propose the amendment, or two-thirds of state legislatures (34 of 50) petition Congress to call a constitutional convention. All 27 existing amendments used the congressional route.</p>
            <span class="step-bar">⅔ threshold</span>
          </div>
        </div>
        <div class="process-step">
          <div class="step-num">2</div>
          <div class="step-body">
            <strong>Ratification — Three-fourths of states</strong>
            <p>Once proposed, ${ratification.statesRequired} of ${ratification.totalStates} state legislatures must vote to ratify. That is exactly ${Math.round(ratification.threshold * 100)}% — the same number this gauge is counting toward. State support shown below is your map of where the political work must happen.</p>
            <span class="step-bar">¾ threshold — ${ratification.statesRequired} of ${ratification.totalStates} states</span>
          </div>
        </div>
      </div>
    </div>

    <div class="state-section">
      <h2>Support by state</h2>
      <p class="state-sub">${ratification.statesRequired} of ${ratification.totalStates} state legislatures must ratify. Every state counts.</p>
      <div id="state-slot"><p style="color:var(--muted);font-size:0.85rem">Be the first to add your state.</p></div>
    </div>

    <footer>
      <div class="servicemark">${content.footer.servicemark}</div>
      <a href="#/about" style="color:inherit">About</a> &nbsp;·&nbsp; <a href="#/why" style="color:inherit">Why This Matters</a> &nbsp;·&nbsp; <button id="share-btn" type="button" class="share-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>Share</button>
    </footer>
  `;

  // Load stats and status in parallel
  const [stats, status] = await Promise.all([
    api.stats().catch(() => null),
    api.status(deviceId).catch(() => null),
  ]);

  // Gauge
  const gaugeSlot = document.getElementById('gauge-slot');
  if (stats) {
    gaugeSlot.innerHTML = renderGauge(stats.pct, stats.count, stats.denominator);
  } else {
    gaugeSlot.innerHTML = '<p style="color:var(--muted);text-align:center;padding:2rem">Could not load stats.</p>';
  }

  // State bars
  if (stats && stats.states.length > 0) {
    document.getElementById('state-slot').innerHTML = renderStateBar(stats.states);
  }

  // CTA button
  const btn = document.getElementById('btn-join');
  if (status && status.joined) {
    btn.textContent = status.state ? `You're In — ${status.state}` : `You're In`;
    btn.classList.add('joined');
    btn.disabled = true;
  } else {
    btn.textContent = "I'm In";
    btn.disabled = false;
    btn.addEventListener('click', () => { location.hash = '#/join'; });
  }

  // Share button — native share sheet where available, clipboard copy otherwise
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    const shareData = {
      title: content.share.title,
      text:  content.share.text,
      url:   SITE_CONFIG.siteUrl,
    };
    shareBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try { await navigator.share(shareData); } catch (_) { /* user cancelled */ }
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        const original = shareBtn.innerHTML;
        shareBtn.textContent = 'Copied!';
        setTimeout(() => { shareBtn.innerHTML = original; }, 1600);
      }
    });
  }
}
