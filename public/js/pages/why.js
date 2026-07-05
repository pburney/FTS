'use strict';

import { SITE_CONFIG } from '../site.config.js';

export function renderWhy(root) {
  const { mission, content } = SITE_CONFIG;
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

      .why-content {
        max-width: 640px;
        margin: 0 auto;
        padding: 2rem 1.25rem 4rem;
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
      }

      .why-section h2 {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 0.85rem;
      }
      .why-section p {
        font-size: 0.92rem;
        line-height: 1.75;
        color: var(--text);
        margin-bottom: 0.85rem;
      }
      .why-section p:last-child { margin-bottom: 0; }
      .why-section a { color: #93c5fd; }

      .stat-block {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 1.25rem 1.5rem;
        margin: 1rem 0;
      }
      .stat-block p { margin-bottom: 0.6rem; font-size: 0.9rem; }
      .stat-block p:last-child { margin-bottom: 0; }
      .stat-block strong { color: var(--text); }

      figure {
        margin: 0;
        text-align: center;
      }
      figure img {
        max-width: 100%;
        height: auto;
        border-radius: var(--radius);
        border: 1px solid var(--border);
      }
      figcaption {
        font-size: 0.78rem;
        color: var(--muted);
        margin-top: 0.6rem;
        line-height: 1.5;
        text-align: left;
      }
      .content-note {
        font-size: 0.8rem;
        color: var(--muted);
        font-style: italic;
        margin-bottom: 0.75rem;
      }

      .sources {
        font-size: 0.82rem;
        color: var(--muted);
        line-height: 1.9;
      }
      .sources a { color: #93c5fd; }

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
      footer a { color: var(--muted); text-decoration: none; }
      footer a:hover { color: var(--text); }
    </style>

    <header>
      <a href="#/" class="home-crumb">← ${mission.title}</a>
      <h1>Why This Matters</h1>
      <p>The case for removing the exception</p>
    </header>

    <div class="why-content">

      <div class="why-section">
        <h2>The objection</h2>
        <p>
          The most common pushback to Fix the 13th isn't "slavery was fine." It's
          narrower and more specific: <em>they were convicted of a crime, so this isn't
          really slavery, it's punishment they earned.</em>
        </p>
        <p>
          That objection deserves a direct answer, not just a moral appeal. Two things
          are true at once: the exception clause has a documented history of being used
          exactly the way you'd fear, and it is still being used today. Neither is
          hypothetical.
        </p>
      </div>

      <div class="why-section">
        <h2>It's not a hypothetical loophole — it's the one that got used</h2>
        <p>
          Within months of the 13th Amendment's ratification in December 1865, Southern
          state legislatures passed "Black Codes" — laws that criminalized loitering,
          vagrancy, breaking curfew, and not carrying proof of employment. These laws
          were written to target newly freed Black people specifically, and they worked:
          for the first time in U.S. history, several state penal systems held more
          Black prisoners than white ones.
        </p>
        <p>
          Once convicted, those prisoners could be — and were — leased out under the
          13th Amendment's own exception clause. States leased tens of thousands of
          people, overwhelmingly Black, to railroads, mines, and plantations. They were
          unpaid, worked under the whip from dawn to dusk, and died at annual rates
          historians estimate between 16% and 25% under this system, sometimes called
          "convict leasing" and sometimes, more bluntly, "slavery by another name." It
          didn't fully end until the 1930s and 40s — not because the amendment stopped
          it, but because industrialization and political pressure eventually did.
        </p>
      </div>

      <div class="stat-block">
        <p><strong>Peter, called "Poor Peter" and "Gordon"</strong>, escaped a Louisiana
        plantation in March 1863. When he reached Union lines, an army doctor examined
        the scarring left by an overseer's whip five months earlier and a photograph was
        taken. Abolitionist newspapers reproduced it by the hundreds of thousands. As one
        editor wrote at the time, it told slavery's story "to the eye" in a way words
        alone hadn't managed.</p>
        <p class="content-note">Historical photograph, 1863. Depicts scarring from a
        whipping.</p>
        <figure>
          <img src="/img/scourged-back-1863.jpg" alt="1863 photograph of Peter's scarred back, taken by McPherson &amp; Oliver, showing extensive keloid scarring from repeated whippings." loading="lazy">
          <figcaption>
            "Scourged Back," McPherson &amp; Oliver, Baton Rouge, 1863. Public domain —
            <a href="https://en.wikipedia.org/wiki/Peter_(enslaved_man)">Wikipedia: Peter (enslaved man)</a>.
          </figcaption>
        </figure>
        <p>
          This picture didn't move people because it depicted an abstraction. It moved
          people because it was one specific man's body. The exception clause in the
          13th Amendment permits producing exactly this — legally — against people
          convicted of a crime. That's not rhetorical; it's the plain text.
        </p>
      </div>

      <div class="why-section">
        <h2>It's still happening</h2>
        <p>
          A 2022 investigation by the ACLU and the University of Chicago Law School's
          Global Human Rights Clinic found that seven state prison systems — Alabama,
          Arkansas, Florida, Georgia, Mississippi, South Carolina, and Texas — pay
          nothing for the vast majority of prison labor. In states that do pay, the
          average is 15 to 52 cents an hour, against a federal minimum wage of $7.25.
        </p>
        <p>
          About 800,000 incarcerated people work behind bars in the U.S. Their labor
          produces at least $2 billion in goods and $9 billion in prison-maintenance
          services every year — and states withhold up to 80% of what little they're
          paid for taxes, "room and board," and court costs. Only about 1% of state
          correctional budgets goes to wages at all.
        </p>
        <p>
          This is why the fix has to be constitutional, not just policy. A law can be
          repealed by the next legislature. The exception clause is the actual source of
          authority that makes all of this legal in the first place.
        </p>
      </div>

      <div class="why-section">
        <h2>What the fix does — and doesn't — change</h2>
        <p>
          Removing the exception clause does not ban work programs in prison. Paid,
          voluntary vocational and work programs are untouched. What it removes is the
          constitutional permission to <em>compel</em> labor — to force it, unpaid or
          near-unpaid, from someone who cannot legally refuse. That's the actual
          distinction the amendment currently fails to draw.
        </p>
      </div>

      <div class="why-section">
        <h2>Sources</h2>
        <p class="sources">
          <a href="https://www.aclu.org/publications/captive-labor-exploitation-incarcerated-workers">ACLU &amp; University of Chicago Global Human Rights Clinic — "Captive Labor: Exploitation of Incarcerated Workers" (2022)</a><br>
          <a href="https://eji.org/news/history-racial-injustice-convict-leasing/">Equal Justice Initiative — "Convict Leasing"</a><br>
          <a href="https://www.history.com/articles/13th-amendment-slavery-loophole-jim-crow-prisons">HISTORY.com — "Does an Exception Clause in the 13th Amendment Still Permit Slavery?"</a><br>
          <a href="https://en.wikipedia.org/wiki/Convict_leasing">Wikipedia — "Convict leasing"</a><br>
          <a href="https://en.wikipedia.org/wiki/Peter_(enslaved_man)">Wikipedia — "Peter (enslaved man)"</a><br>
          <a href="https://www.merkley.senate.gov/the-13th-amendments-fatal-flaw-created-modern-day-convict-slavery-22/">Sen. Jeff Merkley — "The 13th Amendment's Fatal Flaw Created Modern-Day Convict Slavery"</a>
        </p>
      </div>

      <div class="back-link">
        <a href="#/about">← Back to About</a>
      </div>

    </div>

    <footer>
      <div class="servicemark">${content.footer.servicemark}</div>
      <a href="#/">Home</a>
      &nbsp;·&nbsp; <a href="#/about">About</a>
      &nbsp;·&nbsp; <a href="#/why">Why This Matters</a>
    </footer>
  `;
}
