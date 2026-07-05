'use strict';

import { SITE_CONFIG } from '../site.config.js';

function renderSyllogismLines(lines) {
  return lines.map(({ subject, verbType, object }) =>
    `<p>${subject} <em class="${verbType}">${verbType === 'is' ? 'is' : 'is not'}</em> ${object}.</p>`
  ).join('');
}

export function renderAbout(root) {
  const { mission, amendment, syllogism, creator, about, content } = SITE_CONFIG;

  const siteNameParas = about.siteNameSection.paragraphsHtml
    .map(p => `<p>${p}</p>`).join('');
  const whyThisParas = about.whyThisSection.paragraphsHtml
    .map(p => `<p>${p}</p>`).join('');

  root.innerHTML = `
    <style>
      header {
        padding: 1.5rem 1rem 0.5rem;
        text-align: center;
        border-bottom: 1px solid var(--border);
      }
      header h1 { font-size: clamp(1.4rem, 5vw, 2rem); letter-spacing: -0.02em; }
      header p  { color: var(--muted); font-size: 0.9rem; margin-top: 0.25rem; }
      .home-crumb {
        display: inline-block;
        color: var(--muted);
        font-size: 0.78rem;
        text-decoration: none;
        letter-spacing: 0.03em;
        margin-bottom: 0.6rem;
        border-bottom: 1px solid transparent;
      }
      .home-crumb:hover { color: var(--text); border-bottom-color: var(--border); }

      .about-content {
        max-width: 640px;
        margin: 0 auto;
        padding: 2rem 1.25rem 4rem;
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
      }

      .syllogism-hero {
        text-align: center;
        padding: 2.5rem 1.5rem;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
      }
      .syllogism-hero p {
        font-size: clamp(1.1rem, 4vw, 1.4rem);
        line-height: 1.9;
        letter-spacing: -0.01em;
      }
      .syllogism-hero p em {
        font-style: normal;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 0.05em 0.45em;
        border-radius: 5px;
      }
      .syllogism-hero p em.is {
        background: var(--green);
        color: #062910;
      }
      .syllogism-hero p em.is-not {
        background: var(--red);
        color: #2b0505;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 3px;
      }
      .syllogism-hero .therefore {
        color: var(--muted);
        font-size: 2.85rem;
        margin: 0;
      }
      .syllogism-hero .tagline {
        margin-top: 1.25rem;
        font-size: clamp(1.3rem, 5vw, 1.8rem);
        font-weight: 700;
        color: var(--red);
        letter-spacing: -0.02em;
      }

      .about-section h2 {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 0.85rem;
      }
      .about-section p {
        font-size: 0.92rem;
        line-height: 1.75;
        color: var(--text);
        margin-bottom: 0.85rem;
      }
      .about-section p:last-child { margin-bottom: 0; }
      .about-section a { color: #93c5fd; }

      .back-link {
        text-align: center;
        padding-top: 1rem;
      }
      .back-link a {
        color: var(--muted);
        font-size: 0.88rem;
        text-decoration: none;
        border-bottom: 1px solid var(--border);
        padding-bottom: 2px;
        transition: color 0.15s;
      }
      .back-link a:hover { color: var(--text); }

      footer {
        text-align: center;
        padding: 1.25rem 1.5rem 1.5rem;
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
      .footer-nav {
        color: var(--muted);
        font-size: 0.78rem;
      }
      footer a { color: var(--muted); text-decoration: none; }
      footer a:hover { color: var(--text); }
    </style>

    <header>
      <a href="#/" class="home-crumb">← ${mission.title}</a>
      <h1>About</h1>
      <p>Who made this and why</p>
    </header>

    <div class="about-content">

      <div class="syllogism-hero">
        ${renderSyllogismLines(syllogism.lines.slice(0, -1))}
        <p class="therefore">∴</p>
        ${renderSyllogismLines([syllogism.lines[syllogism.lines.length - 1]])}
        <p class="tagline">${syllogism.tagline}</p>
      </div>

      <div class="about-section">
        <h2>Who I am</h2>
        <p>
          I'm ${creator.name}, ${creator.bio}
        </p>
        <p>
          This is a different kind of project. But the impulse is the same: if something
          is broken and you have the skills to build something that might help fix it,
          you build it.
        </p>
      </div>

      <div class="about-section">
        <h2>${about.siteNameSection.heading}</h2>
        ${siteNameParas}
      </div>

      <div class="about-section">
        <h2>Why this</h2>
        ${whyThisParas}
      </div>

      <div class="about-section">
        <h2>The amendment text</h2>
        <p>
          The 13th Amendment was ratified on ${amendment.ratifiedDate}. It reads:
        </p>
        <p style="font-style:italic;color:var(--muted);padding:0.75rem 1rem;border-left:2px solid var(--border)">
          ${amendment.currentHtml}
        </p>
        <p>
          ${amendment.fixDescription}
        </p>
      </div>

      <div class="about-section">
        <h2>How to reach me</h2>
        <p>
          You can find my professional work at <a href="${creator.website.url}">${creator.website.label}</a>,
          or my consultancy at <a href="${creator.consultancy.url}">${creator.consultancy.label}</a>.
          If you have questions about this project, feedback, or just want to spread the
          word, email me at <a href="mailto:${creator.email}">${creator.email}</a>
          — I'd love to hear from you.
        </p>
      </div>

      <div class="back-link">
        <a href="#/">← Back to the count</a>
      </div>

    </div>

    <footer>
      <div class="servicemark">${content.footer.servicemark}</div>
      <div class="footer-nav">
        <a href="#/">Home</a>
        &nbsp;·&nbsp; <a href="#/about">About</a>
        &nbsp;·&nbsp; <a href="#/why">Why This Matters</a>
      </div>
    </footer>
  `;
}
