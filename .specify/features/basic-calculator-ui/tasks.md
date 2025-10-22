# Implementation Tasks — Basic Calculator (HTML + JS, static)

Feature: Basic Calculator — static HTML + JS  
Plan: c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\.specify\features\basic-calculator-ui\impl-plan.md  
Spec: c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\.specify\features\basic-calculator-ui\spec.md

## Phase 1 — Setup (project initialization)
- [x] T001 Initialize npm project and create basic repo structure
- [x] T002 Create dev skeleton files: index.html and src/main.js
- [x] T003 Add build tooling config (Vite)
- [x] T004 Install runtime deps and dev deps
- [x] T005 Create CI workflow file

## Phase 2 — Foundational (blocking prerequisites)
- [ ] T006 [P] [US-FOUND] Create calculator engine module skeleton at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\engine.js
- [ ] T007 [P] [US-FOUND] Add decimal wrapper utility using decimal.js at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\lib\decimal-util.js
- [ ] T008 [P] [US-FOUND] Create expression parser interface (tokenizer + AST) placeholder at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\parser.js
- [ ] T009 [P] [US-FOUND] Implement formatting utility for display rounding/scientific fallback at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\format.js
- [ ] T010 [P] [US-FOUND] Create accessibility baseline CSS and variables at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\styles\base.css
- [ ] T011 Create testing scaffolding (Jest config) and initial engine unit test file at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\jest.config.js and c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\test\engine.test.js
- [ ] T012 Create Playwright E2E config and placeholder test at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\playwright.config.js and c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\basic.ui.spec.js
- [ ] T013 [P] Implement session-scoped history module at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\history.js

## Phase 3 — User Stories (priority order)

### User Story 1 (US1) — P1: Basic arithmetic entry & evaluate
Goal: Allow users to enter digits/operators and compute results via on-screen buttons and keyboard.  
Independent test criteria: entering "12 + 7" and pressing Enter or = shows "19" in result area and adds history entry.

- [ ] T014 [US1] Implement calculator UI grid with buttons and result area at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\calculator.html
- [ ] T015 [US1] Implement input controller wiring (buttons -> input buffer) at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\input-controller.js
- [ ] T016 [US1] Integrate engine.evaluate(expression) invocation on "=" or Enter at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\evaluate-handler.js
- [ ] T017 [US1] Add unit tests for basic evaluation flows at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\test\basic-eval.test.js
- [ ] T018 [US1] Add Playwright E2E: type "12+7" and press Enter, assert "19" at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\basic-eval.spec.js

Parallel opportunities: T014, T015, T017 can be worked in parallel.

### User Story 2 (US2) — P1: Operator precedence, parentheses & decimals
Goal: Ensure correct operator precedence and parentheses evaluation, including decimals.  
Independent test criteria: "2 + 3 * 4" → "14"; "(2.5 + 0.5) * 3" → "9".

- [ ] T019 [US2] Implement parser precedence rules and parentheses handling in c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\parser.js
- [ ] T020 [US2] Wire decimal arithmetic usage into evaluator in c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\engine.js
- [ ] T021 [US2] Unit tests for precedence/parentheses/decimals at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\test\precedence.test.js
- [ ] T022 [US2] Playwright E2E: verify precedence and parentheses UI flows at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\precedence.spec.js

### User Story 3 (US3) — P2: Error handling & edit/backspace
Goal: Show clear errors and provide editing controls to recover.  
Independent test criteria: "5/0" shows friendly error; backspace removes last character correctly.

- [ ] T023 [US3] Implement error detection and standardized error messages in c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\engine.js
- [ ] T024 [US3] Implement Clear and Backspace UI handlers at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\controls.js
- [ ] T025 [US3] Unit tests for error conditions and backspace at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\test\error-and-edit.test.js
- [ ] T026 [US3] Playwright E2E: verify "5/0" error shown and backspace recovers at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\error-edit.spec.js

### User Story 4 (US4) — P2: Clipboard interoperability (copy/paste)
Goal: Copy result/expression as plain text and paste numeric expressions into input.  
Independent test criteria: Copy action places plain text in clipboard; paste into input yields expected expression.

- [ ] T027 [US4] Implement clipboard copy actions for result and expression at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\clipboard.js
- [ ] T028 [US4] Implement paste handling and sanitization for pasted input at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\paste-handler.js
- [ ] T029 [US4] E2E test: copy result and paste into input asserts correct plain text at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\clipboard.spec.js

### User Story 5 (US5) — P3: Local history & recall
Goal: Maintain session-scoped history (default 50) and allow recall for editing.  
Independent test criteria: After 51 calculations, history length is 50 and the most recent entry is present and recallable.

- [ ] T030 [US5] Implement UI history panel and recall action at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\history-panel.html
- [ ] T031 [US5] Hook history module to persist/evict entries in sessionStorage at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\history.js
- [ ] T032 [US5] Unit tests for history persistence and eviction at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\test\history.test.js
- [ ] T033 [US5] E2E: create 51 entries and assert history length and recall at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\e2e\history.spec.js

## Final Phase — Polish & Cross-cutting Concerns
- [ ] T034 [P] Run accessibility audit and fix issues (ARIA labels, focus order) and update files under c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\ui\*
- [ ] T035 [P] Implement responsive layout and touch target sizes; update styles in c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\styles\responsive.css
- [ ] T036 [P] Performance tuning: measure eval times and optimize engine loops at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\src\engine.js
- [ ] T037 [ ] Write user documentation (rounding, errors, history) at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\docs\user-guide.md
- [ ] T038 [ ] Add release/build checklist and CDN deploy instructions at c:\Users\Uday Komanduru\OneDrive\AI Learning\spec-kit\calc\docs\release.md

---

## Dependencies (user story completion order)
1. Setup (T001–T005) → must complete first.
2. Foundational (T006–T013) → blocks user stories.
3. User Stories in order: US1 (T014–T018), US2 (T019–T022), US3 (T023–T026), US4 (T027–T029), US5 (T030–T033)
4. Polish tasks (T034–T038) run after primary stories or in parallel where marked [P].

## Parallel execution examples
- Implement UI skeleton (T014) and input controller (T015) in parallel.
- Engine decimal wrapper (T007), formatting util (T009), and parser skeleton (T008) can be developed in parallel (T006–T009 marked [P]).
- Accessibility fixes (T034), responsive CSS (T035), and performance tuning (T036) are parallelizable.

## Implementation strategy
- MVP: Complete Setup + Foundational + US1 (T001–T018). This delivers a working calculator for core arithmetic.
- Incremental: Add precedence/parentheses (US2) next, then error handling & edit (US3), clipboard (US4), history (US5).
- TDD: Write unit tests (Jest) for engine pieces before implementing logic; add Playwright E2E for each user story.

## Validation — Checklist format conformance
- All tasks use required checklist format with TaskID, optional [P], required [USx] for story tasks, and include absolute file paths.
