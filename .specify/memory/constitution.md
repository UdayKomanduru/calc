# Calculator Web App Constitution

## Core Principles

### I. Static-First
The product is a static web application: HTML, CSS, and JS assets built once and deployed to a CDN or static host. No application-specific server runtime is required to compute results. All computation runs locally in the browser (or in an optional controlled library used on trusted backends).

### II. Library-First
The calculation engine is a framework-agnostic, well-typed library (TypeScript) that can be used by the static UI or published as an npm package. UI code is a thin client that delegates parsing and evaluation to the library.

### III. Deterministic & Correct Arithmetic
Use decimal / arbitrary-precision arithmetic (e.g., decimal.js, big.js) to avoid floating-point surprises. Support:
- +, −, ×, ÷ with standard precedence and parentheses
- unary +/−, decimals, percent, exponent notation
- clear error reporting for syntax errors, divide-by-zero, overflow
Precision target: stable results to at least 12 significant digits; configurable rounding/formatting utilities.

### IV. Test-First (NON-NEGOTIABLE)
TDD for the library. Minimum automated tests:
- Unit tests for parser and evaluator (edge cases, precedence, associativity)
- Integration tests for library+UI flows
- E2E tests for critical user journeys (keyboard entry, clicks, copy/paste)
Minimum coverage: library >= 90% (recommended); UI coverage as practical.

### V. Security, Accessibility & Observability
- No eval or code execution of user input. Only accept expression strings or tokenized input.
- Strict Content Security Policy (CSP) compatible build (no inline scripts/styles).
- Sanitize all user-visible text; avoid XSS vectors.
- WCAG AA accessibility: keyboard-first, proper ARIA roles, focus management, contrast.
- Structured, non-PII logging for local diagnostics (debug level). No telemetry without consent.

## Additional Constraints

- Technology minimums:
  - Library: TypeScript, exported types, unit tests with Jest or equivalent.
  - UI: Static site built with a modern bundler (Vite/ESBuild) producing plain static assets. Framework-agnostic examples (React, Preact, or vanilla) permitted.
  - E2E: Playwright or Cypress.
  - CI: GitHub Actions (lint, test, build, publish).
- Build & delivery:
  - Produce an index.html entry and hashed static assets ready for CDN.
  - Bundle size budget: initial JS <= 200 KB gzipped (prefer smaller).
  - Assets must be tree-shakable and CSP-friendly (no runtime eval).
  - Optional: service worker for offline/read-cached UI only; calculator logic must still be deterministic offline.
- Persistence & privacy:
  - Local storage/session storage for history and preferences only; opt-out available; no server-side storage by default.
- Performance:
  - Typical expression evaluation must complete <50 ms on modern consumer hardware.
  - First meaningful paint target: <= 1s on 3G simulated (progressive enhancement acceptable).
- Browsers:
  - Support evergreen browsers (latest 2 releases) and graceful degradation otherwise.
- Dependencies:
  - Prefer small, well-maintained libraries; avoid transitive native modules in the browser bundle.
- Licensing:
  - Code released under a permissive license (e.g., MIT) or otherwise compatible with project goals.

## Development Workflow, Review Process, Quality Gates

- Branching & PRs:
  - Feature branch per change. PR required for all merges to main.
  - PR must include tests for new behavior and a short description of user-visible changes.
- Reviews:
  - At least one approving maintainer review for non-trivial changes.
  - Accessibility review required for UI/UX changes affecting interaction.
- CI gates:
  - CI must run lint, typecheck, unit tests, and build.
  - Coverage gate for core library: >= 90%. Failures block merge.
  - E2E run on main or release branches.
- Releases:
  - Semantic Versioning (MAJOR.MINOR.PATCH).
  - Use automated release tooling (semantic-release or equivalent) for published packages and release notes.
  - Breaking changes require a major bump and migration notes.

## Governance

- Constitution supersedes informal conventions. Changes require:
  - Open issue describing the change + PR implementing the change.
  - Approval by at least two maintainers or owners.
  - Migration plan for breaking changes if consumers exist.
- Deprecation policy:
  - Deprecations must be documented, announced, and supported for at least one major release cycle.
- Incident response:
  - Critical security or correctness bugs must be triaged immediately, with a hotfix branch and expedited release.
  - Post-mortem required for major incidents.
- Documentation:
  - Publicly available README, API docs for the library, and a short developer guide for building and deploying the static site.

**Version**: 1.0.0 | **Ratified**: 2025-10-21 | **Last Amended**: 2025-10-21
