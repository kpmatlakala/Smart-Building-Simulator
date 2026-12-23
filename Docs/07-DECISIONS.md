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
Auth, database, storage, hosting, analytics, R3F adoption, testing framework, external LMS protocol, and course accreditation mappings.
