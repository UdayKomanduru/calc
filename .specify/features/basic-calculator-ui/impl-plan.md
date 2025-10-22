# Implementation Plan — Basic Calculator (static HTML + JS)

## Technical Context
- Target output: static site (index.html + hashed JS/CSS assets) served from CDN or static host.
- UI: Plain HTML, modern CSS, and ES modules (plain JavaScript). Progressive enhancement for older browsers.
- Build: lightweight bundler (Vite/ESBuild) to produce static assets; dev server for local testing.
- Calculation engine: in-browser JS module (ESM). Use decimal.js (or similar) for arbitrary/decimal precision arithmetic to meet precision goal.
- Persistence: sessionStorage for history (no server/databases).
- Accessibility: WCAG AA target for primary flows.
- Testing: Jest for unit tests (engine), Playwright for E2E; CI via GitHub Actions.
- Metrics: evaluation time <50 ms typical; first meaningful paint target <=1s on slow connections.

## Constitution Check (pull from)
- Constitution path: c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\.specify\memory\constitution.md
- Relevant constitution constraints:
  - Library-First, TypeScript library recommended (Library: TypeScript, exported types).
  - Static-first: static assets and local computation — satisfied.
  - Use of decimal/arbitrary-precision arithmetic — satisfied (decimal.js).
  - Test-First and coverage gates — must meet tests and CI.
  - CSP-friendly build and no runtime eval — must ensure bundler/asset choices avoid eval.

### Gate Evaluation
- Conformance:
  - Static-first: PASS (static HTML/JS).
  - Decimal arithmetic: PASS (choose decimal.js).
  - CSP & no-eval: PASS if bundler configured without runtime-eval (ESBuild/Vite config).
  - Test-first: MUST follow (test plan included).
- Deviation:
  - Constitution requires a TypeScript library (Library: TypeScript). This plan uses plain JavaScript for the UI and calculator module to match your request.
  - Decision: Acceptable deviation with mitigation:
    - Implement the calculator as a well-scoped ES module with strong unit tests and JSDoc type annotations.
    - Publish TypeScript type declarations (.d.ts) in a follow-up task or provide a small TypeScript migration plan.
    - Require maintainer acknowledgement/approval for the deviation before merging.
  - Action: Add a short research task to evaluate adding TypeScript types or migrating to TS later.

## Phase 0 — Research & Decisions (deliverable: research.md)
Research tasks and outcomes (resolved here as reasonable defaults):
- Decision: Use decimal.js for arithmetic. Rationale: well-known, small, reliable for decimal precision.
- Decision: Use Vite (ESBuild) for dev/build. Rationale: fast builds, CSP-friendly output; can produce plain JS bundles.
- Decision: Implement calculator engine as an ES module in plain JS with JSDoc; provide optional .d.ts in repo for consumers.
- Decision: Use sessionStorage for history; default limit 50 entries.
- Decision: No backend APIs; create a contracts note that no server endpoints are required.
- Decision: Provide unit tests (Jest) for engine and Playwright E2E for UI.

## Phase 1 — Design & Contracts (deliverables)
- data-model.md created with entities: Expression, Result, HistoryEntry.
- contracts/: single artifact noting no external API; local-only contracts for potential future library packaging.
- quickstart.md with dev-build-preview instructions (Windows friendly).

## Phase 2 — Agent Update
- Run agent update script to add new tech keywords (decimal.js, Vite, sessionStorage) to agent context.

## Artifacts (generated)
- research.md
- data-model.md
- contracts/no-backend-api.md
- quickstart.md
- impl-plan.md (this file)

**Next actions / approvals**
- Maintainer approval required for TypeScript-deviation gate. If approved, schedule follow-up task to add .d.ts or migrate to TypeScript.