# Current state: Phase 2B development prototype

[Review patch for learner home and first-person walkthrough](14-LEARNER-HOME.md) covers the changes since the baseline below.

**Implemented on feature/phase-2b-walkable-tdsa, pending review.** Based on
68e708d (feature/phase-2-study-fire), including orientation PR #3 and fire PR #4.
This is a stacked feature; no merge or deployment is included.

## Implemented

- Next.js 16.5.3 / React 19.3.1 / TypeScript / Tailwind 4 / Three.js.
- Primary walkable TDSA Study 01 environment, thirteen spaces, derived collision
  proxies, guarded floor/spawn, camera obstruction and natural acceleration.
- Supplied male/female animated review characters and actual 3D selection preview.
- Original hall and articulated Engineer/Technician mannequins as fallbacks.
- Keyboard/mouse and touch joystick/look/run, pause, resets, character selection.
- In-world fictional MCP-01 and SD-02 prompts opening the existing deterministic
  fire exercise; accessible device-list and standalone orbit/text exercise retained.
- Shared in-memory fire state across simulator child routes; no backend or grade.
- Loading/retry/error recovery, abort/disposal, adaptive quality and TDSA UI tokens.
- Unit collision/scenario checks and desktop/touch browser verification.

See [Phase 2B details](11-WALKABLE-TDSA.md) and
[evidence](evidence/phase-2b/README.md) for exact results and limitations.
The [V0.1 walkthrough](10-WALKTHROUGH.md) remains a historical fallback record.

## Preserved inputs and scope

Original GLB/Blender, handoff and _/PSU VR - Demo/ remain unchanged. Runtime
ceiling/ground/guard additions and a Reception coffee-table translation are
separate documented study corrections, not a redesign of source walls/doors.
The owner authorized the supplied Ready Player Me models for non-commercial
development while original characters are prepared. Commercial clearance is
not established. Installed Socket.IO, GSAP, NippleJS and Zustand do not imply
active multiplayer, animation or global-state integration.

## Proposed / not implemented

Owned technical/PPE characters, realistic equipment models, approved device
locations, formal assessment, LMS/enrolments/authentication/persistence,
multiplayer, instructor sessions, production integrations and VR.

## Unverified

Physical Android GPU performance, thermals and usability; hardware desktop
frame-rate targets; commercial asset rights; surveyed building dimensions,
architectural corrections and SME curriculum approval. All equipment and zones
remain explicitly fictional; there is no accreditation or compliance claim.
