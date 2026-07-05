'use strict';

// Instance configuration for FTS (Civic Consensus Tracker)
// Copy this file to site.config.js and customize for your deployment.
// site.config.js is listed in .gitignore and is never committed.

export const SITE_CONFIG = {
  // Canonical URL for this deployment — used in OG tags and the share button.
  siteUrl: 'https://jordan92.com',

  mission: {
    title:       'Fix the 13th',
    tagline:     'One small deletion. One enormous difference.',
    description: 'The 13th Amendment still permits slavery as punishment for a crime. Add your voice to a public, growing count demanding those words be removed.',
  },

  // Cloudflare Turnstile bot-protection credentials.
  // siteKey is public-facing (visible in browser JS). workerUrl lives in .env.
  turnstile: {
    siteKey: '0x4AAAAAADvalxI7vV_NKER8',
    action:  'fts-join',
  },

  // The text being changed — used on the home page, join page, and about page.
  amendment: {
    // currentHtml may include <mark> tags to highlight the clause being removed.
    currentHtml:      '"Neither slavery nor involuntary servitude, <mark>except as a punishment for crime whereof the party shall have been duly convicted,</mark> shall exist within the United States, or any place subject to their jurisdiction."',
    proposedText:     '"Neither slavery nor involuntary servitude shall exist within the United States, or any place subject to their jurisdiction."',
    exceptionClause:  '"except as a punishment for crime whereof the party shall have been duly convicted"',
    ratifiedDate:     'December 6, 1865',
    fixDescription:   'The fix is a deletion, not a rewrite. Remove the exception clause. The rest of the sentence stands exactly as written. One small deletion. One enormous difference.',
  },

  // Constitutional ratification thresholds shown in the UI.
  ratification: {
    threshold:      0.75,  // 75%
    statesRequired: 38,
    totalStates:    50,
  },

  // The logical syllogism shown on the home and about pages.
  syllogism: {
    tagline: 'Fix the 13th.',
    lines: [
      { subject: 'America', verbType: 'is',     object: 'Freedom' },
      { subject: 'Slavery', verbType: 'is-not', object: 'Freedom' },
      { subject: 'Slavery', verbType: 'is-not', object: 'America' },
    ],
  },

  // Creator / maintainer info rendered on the About page.
  creator: {
    name:        'Paul Burney',
    bio:         'a software developer and independent technologist based in the United States. I\'ve spent my career building systems that help people learn, connect, and get things done — from a caregiving platform that enabled millions of volunteer events, to educational tools for school kids, to baseball simulations to bring history back to life.',
    email:       'fixthe13th@burney.ws',
    website:     { url: 'https://paulburney.com/', label: 'PaulBurney.com' },
    consultancy: { url: 'https://burney.ws/',      label: 'Burney Web Services' },
  },

  // About-page sections that are instance-specific.
  about: {
    // Explains the origin of the site's name / domain.
    siteNameSection: {
      heading: 'Why “Jordan92”',
      paragraphsHtml: [
        'This site lives at <strong>jordan92.com</strong>. Though 1992 <em>was</em> the year Michael Jordan first repeated a championship with the Bulls, <strong>this</strong> site is named instead for the magical 1992 graduating class from David Starr Jordan High School in Long Beach, California. Go Panthers!',
        'Ms. Stebbins brought U.S. History to us back then, and Mr. Dadurka hammered in the finer points of government along with his college class ring on the lectern. I learned what was taught well enough to pass an AP exam or two, but somehow those thirteen words in the 13th Amendment and their implications escaped all attention.',
        'I was the kid who always knew the answer, but it turns out one I’d missed has been staring me in the face the whole time. This site is my attempt to bring that answer to all of my fellow freedom-loving Americans. Let’s make freedom the law of the land.',
      ],
    },
    // Motivates the cause — why this specific change matters.
    whyThisSection: {
      paragraphsHtml: [
        'The slavery exception in the 13th Amendment is one of those facts that, once you really sit with it, you can’t un-know. It is right there in the text of the Constitution — the document that is supposed to be the foundation of American freedom. Thirteen words that say: in certain circumstances, slavery is fine.',
        'The logic of removing it is airtight. If we believe America stands for freedom, and we believe slavery is not freedom, then slavery has no place in America — not as punishment, not as exception, not in any form. The argument writes itself. What has been missing is a clear, public count of how many people agree.',
        ‘That’s what <a href="https://github.com/pburney/FTS">this open-source project</a> is. Not a petition that disappears into a database. Not a hashtag. A number, growing, tied to the actual threshold that the Constitution requires — 75%, 38 of 50 states — so that the political math is undeniable.’,
        'If you’re wondering whether this is really still a live issue, or want the history and the data behind it, read <a href="#/why">Why This Matters</a>.',
      ],
    },
  },

  content: {
    joinPage: {
      heading:       'Count Me In',
      intro:         'You’re agreeing that the 13th Amendment should simply read:',
      checkboxLabel: 'I agree with the proposed change above and want to be counted.',
      buttonText:    'Count Me In',
    },
    share: {
      title: 'Fix the 13th',
      text:  'The 13th Amendment still permits slavery as punishment for a crime. Add your voice to a public, growing count demanding it be removed.',
    },
    footer: {
      servicemark: 'Conceived — Juneteenth 2026 · Liberated — America250',
    },
  },
};
