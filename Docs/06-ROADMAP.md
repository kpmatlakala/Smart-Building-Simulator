# Roadmap and delivery gates

## V0.2 feature branch

Study 01 orbit view, device selection and both Phase 2 exercises are implemented.
See [current state](02-CURRENT-STATE.md). The physical Android and performance
gates below remain open. The original hall remains the walkable environment.

## Orientation precursor — V0.1

Implemented on the feature branch: original training hall/mannequins, third-person controls, collision, one fictional orientation station and text alternative. External reference assets await clearance. This precedes Phase 1 equipment selection; it does not close that milestone. Next: validate Study 01 dimensions/collision and physical Android behaviour using the [conversion checklist](10-WALKTHROUGH.md#study-01--tdsa-building-conversion-checklist--proposed).


## Phase 0 — baseline (this PR)
Document existing assets, boundaries, agent rules, risks and product decisions. No new LMS functionality claimed.

## Phase 1 — scene vertical slice
- Inspect and optimise the existing TDSA GLB.
- Client-only 3D viewer, camera/navigation, mobile touch controls, loading/error state.
- One selectable equipment marker with accessible list alternative.
**Done when:** browser smoke test on desktop and Android; no runtime SSR failure; scene loads within agreed performance budget.

## Phase 2 — deterministic fire alarm scenario
- Typed device/zone model; simulated activation, acknowledge/reset, fault state and event log.
- Pure simulation state transitions with unit tests.
**Done when:** same event sequence yields same outcome; incorrect actions generate explainable feedback.

## Phase 3 — dedicated LMS MVP
- Auth and role enforcement; course/module/lesson pages; enrolment.
- Quiz and practical attempts, rubric scoring, server-side persistence, progress dashboard.
- Instructor review and basic export.
**Done when:** end-to-end learner/instructor tests pass and access-control tests prevent cross-user reads.

## Phase 4 — readiness
Accessibility and mobile profiling, backups, privacy/security review, training content SME sign-off, monitoring, deployment and user acceptance.

## Backlog candidates (not commitments)
PWA, multiplayer, xAPI/LTI adapter, additional BMS domains, native Android/Unity, VR.

## Work-item template
Goal; source/context; in scope/out of scope; acceptance criteria; affected Docs; tests; security/privacy impact; screenshots or demo; known limitations.
