# ADR 001: Participant Identity Verification

**Status:** Proposed

---

## Context

FTS tracks civic participation with a goal of measuring genuine consensus — ideally one signal per person. The current mechanism assigns each browser session a UUID stored in `localStorage`. This works for session continuity but provides no meaningful identity guarantee: a participant can invalidate or regenerate their identity by clearing storage, opening an incognito window, or switching devices.

The question is how much identity assurance the project needs, and at what cost in friction.

### Mechanism Spectrum

The available options range from zero friction / zero assurance to very high friction / strong assurance:

| Mechanism | Spoofability | Friction |
|---|---|---|
| UUID in localStorage | Trivial (clear storage) | Zero |
| Browser fingerprinting | Hard but possible | Zero |
| ToS / email verification | Easy (throwaway email) | Low |
| OAuth (Google/Apple) | Harder (phone-backed accounts) | Medium |
| SMS verification | Hard (costs money/SIM) | Medium-high |
| Government ID / KYC | Very hard | Very high |

### Key Insight: ToS Is Not a Real Gate

A pattern sometimes considered is requiring account creation and ToS acceptance before participating — similar to how HuggingFace gates access to certain ML models. This adds social friction (you agreed, timestamped, account can be revoked) and a paper trail, but it is not meaningfully stronger than UUID for a determined actor. Throwaway email addresses are free and instant. ToS acceptance is a social contract, not a technical lock.

---

## Decision

For a civic consensus tool, **SMS verification** is the practical sweet spot:

- Real enough to deter casual manipulation (a phone number is harder to fabricate than an email)
- Not so burdensome that it kills casual participation
- Ties one signal to one SIM, which approximates one person better than any zero-friction mechanism

**OAuth (Google/Apple sign-in)** is a viable alternative if SMS integration adds too much complexity. Google and Apple accounts are increasingly phone-backed and have their own identity verification layers, making them harder to farm than throwaway email accounts.

The current UUID mechanism is appropriate only for early development and low-stakes deployments where data quality is less important than ease of participation.

---

## Consequences

- **Participation volume** will decrease as friction increases — this is expected and acceptable if the goal is signal quality over raw numbers.
- **SMS** requires a provider (Twilio, AWS SNS, etc.) and a small per-message cost (~$0.01/SMS). Needs a phone number for sending.
- **OAuth** requires registering the app with Google/Apple and handling OAuth flows, but has no per-use cost and no infrastructure to maintain.
- Either upgrade meaningfully improves the "one person, one voice" guarantee compared to the current UUID approach.
- Browser fingerprinting could supplement any of the above as a secondary signal, but should not be used as a primary mechanism due to privacy concerns and its defeatable nature.
