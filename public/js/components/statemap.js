'use strict';

const GREEN_THRESHOLD = 0.75;
const RED_THRESHOLD   = 0.10;

function barColor(pct) {
  if (pct >= GREEN_THRESHOLD) return '#16a34a';
  if (pct >= RED_THRESHOLD)   return '#ea580c';
  return '#dc2626';
}

export function renderStateBar(states) {
  if (!states || states.length === 0) return '';

  const rows = states.map(s => {
    const pct   = s.pct || 0;
    const color = barColor(pct);
    const width = Math.max(pct * 100, 0.3).toFixed(2);
    const label = s.denominator
      ? `${s.count.toLocaleString()} of ~${s.denominator.toLocaleString()} (${(pct * 100).toFixed(4)}%)`
      : `${s.count.toLocaleString()} participants`;

    return `
      <div class="state-row-item">
        <div class="state-name">${s.name}</div>
        <div class="state-bar-wrap">
          <div class="state-bar-fill" style="width:${width}%;background:${color}"></div>
        </div>
        <div class="state-count">${label}</div>
      </div>
    `;
  }).join('');

  return `
    <style>
      .state-bar-list { display: flex; flex-direction: column; gap: 0.75rem; }
      .state-row-item { display: grid; grid-template-columns: 7rem 1fr auto; gap: 0.5rem; align-items: center; }
      .state-name  { font-size: 0.82rem; color: var(--muted); text-align: right; }
      .state-bar-wrap {
        background: var(--border);
        border-radius: 999px;
        height: 8px;
        overflow: hidden;
      }
      .state-bar-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.4s ease;
        min-width: 3px;
      }
      .state-count { font-size: 0.75rem; color: var(--muted); white-space: nowrap; }
    </style>
    <div class="state-bar-list">${rows}</div>
  `;
}
