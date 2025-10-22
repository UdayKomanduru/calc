# Research — Basic Calculator (decisions & rationale)

## Decision 1: Language & Module format
- Decision: Plain ES modules (modern JavaScript) + HTML/CSS for UI. Use JSDoc for types.
- Rationale: You requested HTML + JS. ES modules provide modularity without requiring TypeScript immediately.
- Alternatives: Full TypeScript library. Implication: better types & dev DX but extra build step and transpilation.

## Decision 2: Arithmetic precision library
- Decision: Use decimal.js (or equivalent small decimal library) for deterministic decimal arithmetic.
- Rationale: Meets 12 significant digits requirement and avoids floating-point surprises.

## Decision 3: Build tooling
- Decision: Use Vite (ESBuild) for dev and build pipeline.
- Rationale: Fast builds, modern ESM support, produces static assets, and can be configured CSP-friendly.

## Decision 4: History persistence
- Decision: sessionStorage with default limit 50 entries; opt-out in settings.
- Rationale: Simple, local-only persistence matching privacy constraint.

## Decision 5: Testing & CI
- Decision: Jest for unit tests (engine), Playwright for E2E; GitHub Actions for CI.
- Rationale: Aligns with constitution testing requirements.

## Decision 6: Accessibility & touch targets
- Decision: Touch targets >=44x44 CSS pixels; keyboard-first focus management & ARIA roles.
- Rationale: Matches WCAG AA and mobile usability guidance.

## Alternatives Considered
- Use Big.js instead of decimal.js — both acceptable; decimal.js chosen for richer API and community usage.
- Full TypeScript library — deferred to a follow-up to keep scope aligned with explicit request.

## Research summary: Decisions made as reasonable defaults per request to use HTML + JS and no DB.