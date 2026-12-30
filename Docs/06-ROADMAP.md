# Roadmap and delivery gates

## Phase 2B feature branch

Study 01 is now the primary walkable environment with animated review characters,
derived collision and in-world access to both fire exercises. Original hall and
mannequins remain fallbacks. See [implementation](11-WALKABLE-TDSA.md) and
[current state](02-CURRENT-STATE.md). Physical Android, hardware performance,
commercial asset rights and design approval gates remain open.

## Next work on the walkable building

- **Phase 2B.1 · Indoor navigation.** Compare camera and inspection views before changing room dimensions. Record desktop and touch results.
- **Phase 2C · First LMS lesson.** Session-only [00.01, What is a BMS?](12-BMS-LEARNING-PATH.md) implementation is available for review with a briefing, read-only overview, alarm and fault comparison, accessible alternative, feedback and return to the course. LMS accounts and persisted progress remain proposed.
- **Phase 2D · Equipment.** Add reviewed devices and interactions for Fire & Security lessons. Use the Installer module map to prioritise content before Phase 3 persistence and assessment.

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
