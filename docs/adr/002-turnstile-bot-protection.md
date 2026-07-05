# ADR 002: Turnstile Bot Protection on Join

**Status:** Accepted

---

## Context

ADR 001 established that the UUID-in-`localStorage` identity mechanism is trivially spoofable by a human (clear storage, incognito, another device). A separate but related risk: nothing stops a *script* from POSTing arbitrary UUIDs to `/api/join` in bulk, since the endpoint was previously gated only by a per-IP rate limiter (5 req / 15 min).

This ADR addresses the bot/script risk specifically. It does not resolve ADR 001's open question — a determined human can still manually rejoin from multiple devices. Turnstile raises the cost of *automated* fabrication; it does not deliver "one person, one signal."

## Decision

Added Cloudflare Turnstile to the join flow, verified server-side before any DB write:

- Widget (managed/non-interactive mode) rendered explicitly in `join.js` via the Turnstile JS API rather than relying on implicit auto-render — more reliable in a hash-routed SPA where the widget's container is injected long after the Turnstile script loads.
- Verification happens via Cloudflare's official **managed-Worker pattern** (a dedicated Worker deployed to Paul's Cloudflare account proxies the call to `https://challenges.cloudflare.com/turnstile/v0/siteverify`), rather than Express calling siteverify directly.
  - The simpler direct-from-Express approach was considered and initially recommended (FTS already has its own backend in the request path, so a proxy Worker adds a hop for no technical benefit) — overridden by explicit user choice to use Cloudflare's documented pattern.
  - Worker deployed as `turnstile-siteverify-fts`, first Worker ever deployed to this Cloudflare account (see memory: `reference_cloudflare_account.md` for account ID / workers.dev subdomain).
- `src/routes/api.js` requires and verifies `token` against the Worker whenever `TURNSTILE_WORKER_URL` is configured; falls back to open (no token required) if unconfigured, so local dev without Cloudflare access still works.

## Consequences

- Scripted bulk-join attempts are blocked unless the attacker also solves/replays a valid Turnstile token — meaningfully raises the bar over rate-limiting alone.
- Does **not** address manual multi-device human participation (still ADR 001's open question).
- `ALLOWED_ORIGIN` on the Worker is currently `"*"` — required so local dev (`http://localhost:3000`) can call it during testing. **Should be tightened to `https://jordan92.com`** once the site is fully live and localhost testing is no longer needed; `EXPECTED_HOSTNAME` could then also be set for additional replay protection.
- Adds an external dependency (Cloudflare Workers) to the join path; if the Worker or Cloudflare's siteverify endpoint is unreachable, joins fail closed (502) rather than silently allowing unverified participants.
