'use strict';

const RED_THRESHOLD   = 0.10;
const GREEN_THRESHOLD = 0.75;

function pctColor(pct) {
  if (pct >= GREEN_THRESHOLD) return '#16a34a';
  if (pct >= RED_THRESHOLD)   return '#ea580c';
  return '#dc2626';
}

function pctLabel(pct) {
  if (pct >= GREEN_THRESHOLD) return '¾ reached — the constitutional ratification bar. Time to demand action.';
  if (pct >= RED_THRESHOLD)   return 'Growing. Keep sharing.';
  return 'Just getting started.';
}

// SVG arc gauge — 0% at bottom-left, 100% at bottom-right (180° sweep)
function arcPath(pct, r = 80) {
  const capped = Math.min(Math.max(pct, 0), 1);
  const angle  = capped * Math.PI; // 0 → π
  const x = 100 - r * Math.cos(angle);
  const y = 100 - r * Math.sin(angle);
  const large = capped > 0.5 ? 1 : 0;
  return `M ${100 - r},100 A ${r},${r} 0 ${large} 1 ${x.toFixed(2)},${y.toFixed(2)}`;
}

export function renderGauge(pct, count, denominator) {
  const color    = pctColor(pct);
  const label    = pctLabel(pct);
  const display  = (pct * 100).toFixed(4) + '%';
  const countFmt = count.toLocaleString();
  const denomFmt = denominator.toLocaleString();

  return `
    <div class="gauge-wrap">
      <svg viewBox="0 0 200 110" class="gauge-svg" aria-label="${display} of estimated US smartphone users have joined">
        <!-- Track -->
        <path d="M 20,100 A 80,80 0 0 1 180,100" fill="none" stroke="#2a2a2a" stroke-width="14" stroke-linecap="round"/>
        <!-- Fill -->
        <path d="${arcPath(pct)}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"
              style="transition: stroke-dashoffset 0.6s ease, stroke 0.6s ease"/>
      </svg>
      <div class="gauge-center">
        <span class="gauge-pct" style="color:${color}">${display}</span>
        <span class="gauge-count">${countFmt} of ${denomFmt}</span>
      </div>
      <p class="gauge-label" style="color:${color}">${label}</p>
    </div>
  `;
}
