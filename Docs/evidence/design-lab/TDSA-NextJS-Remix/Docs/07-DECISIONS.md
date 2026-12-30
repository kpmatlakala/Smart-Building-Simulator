# Architecture decision record index

## ADR-001 — Web-first product
**Status:** Proposed baseline (2026-12-23).
**Context:** Android, desktop and browser access with a future external LMS integration.
**Decision:** Continue existing Next.js App Router and Three.js direction rather than replacing the app with Unity.
**Consequences:** Optimise browser assets and controls; Unity remains optional for later native/VR use.

## ADR-002 — Dedicated LMS first
**Status:** User-directed scope (2026-12-23).
**Decision:** Build BMS-specific LMS features within this product now. Defer the wider DSA LMS integration design until the owner supplies its platform and requirements.
**Consequences:** Keep learner and assessment domain models independent of any future external integration.

## ADR-003 — Preserve prototype and generated agent rules
**Status:** Accepted working rule (2026-12-23).
**Decision:** Preserve `_/PSU VR - Demo/` as reference and retain Next.js-generated root AGENTS instructions. Migrate features deliberately with tests.

## ADR-004 — Source of truth for multi-agent work
**Status:** Accepted working rule (2026-12-23).
**Decision:** GitHub PRs/issues and versioned Docs govern implementation; chat summaries are non-authoritative until committed.

## Pending ADRs
Auth, database, storage, hosting, analytics, R3F adoption, external LMS protocol, and course accreditation mappings.

## ADR-009 — Isolated LMS + BMS visual study

**Status:** Proposed visual direction for review, 29 December 2026.
**Decision:** Remix the user-supplied interface references in an isolated
`/design-lab` route. Use the existing TDSA identity, supplied building assets and
optional orbit renderer. Connect learning, building inspection and a proposed
lesson editor through a shared shell; label sample data and temporary state.
**Consequences:** Existing application routes and deterministic fire rules stay
independent. This introduces no production LMS, accounts, persistence, publishing,
assessment or multiplayer. Review the concept before applying the shell to real
lessons. See [design study](13-LMS-BMS-DESIGN-STUDY.md).

## ADR-005 — Playable orientation before equipment and LMS
**Status:** Implemented on feature/simulator-walkthrough, 2026-12-26.
**Decision:** Deliver a browser-only orientation first. Use original primitive hall/mannequins while component-level asset clearance is unverified; keep the archive intact. Use existing Three.js with capsule/octree collisions and pure in-memory task rules. No R3F, backend or global store is needed. Node tests cover task/physics; Playwright covers desktop/touch walkthroughs.
**Consequences:** No realistic equipment, grades, authentication, persistence or multiplayer in V0.1. Study 01 conversion and physical Android checks remain next.


## ADR-006 — Study 01 exercise view
Use the supplied GLB and the Reception and Server room label points from the
Study 01 handoff. Device IDs, zones and per-device panel behaviour are fictional.
The controller in src/features/fire/scenario.ts has no clock, renderer or network
dependency. The full model loads only in the exercise view. Render on camera or
viewport changes. Preserve the walkthrough while collision geometry and scale
await validation. The PSU library in public/psu remains available for future
asset selection. This exercise needs no external models, textures or fonts.

## ADR-007: Walkable Study 01 with development characters
**Status:** Implemented on feature/phase-2b-walkable-tdsa, pending review, 2026-12-26.
**Decision:** Preserve source GLB/Blender and the archive. Generate separate metre-based
collision proxies and apply one documented furnishing translation; add provisional
ceiling/ground/guards. Keep the original hall and mannequins as explicit fallbacks.
Use supplied male/female models only for owner-authorized non-commercial development
while owned avatars are prepared. Bind existing clips by name and use local Draco.
Keep pure fire rules unchanged and share their in-memory session through the
simulator layout. Use the supplied TDSA red/neutral square-surface style direction.
**Consequences:** Architectural corrections and commercial rights require review;
physical Android profiling remains open. No new dependency, backend, LMS, live
equipment or deployment is introduced. See [implementation](11-WALKABLE-TDSA.md).

## ADR-008 — Organise simulation activities around the BMS curriculum

**Accepted direction, 27 December 2026.** BMS is the department. Fire & Security is the first specialisation and Fire Alarm Installer the pilot part-qualification. The [learning path](12-BMS-LEARNING-PATH.md) starts with TDSA introductory lessons. Courses reuse the building through lesson-specific activities. Record exploration, practice, assessed attempts and workplace evidence separately. The LMS remains proposed.

## ADR-009 — Learner entry and camera modes

**Review patch, 30 December 2026.** The root route opens learner tasks. Keep authoring in the design study. Knowledge checks alone determine local lesson progress. A camera switch changes rendering only. Retain Study 01 for controlled comparisons before editing geometry. See [learner home](14-LEARNER-HOME.md).
