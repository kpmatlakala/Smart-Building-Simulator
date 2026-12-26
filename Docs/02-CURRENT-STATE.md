# Current state — simulator V0.2

## Phase 2 branch

At /simulator/fire, Study 01 loads from public/TDSA_FloorPlan_v0.3.
Two selectable room markers and a keyboard-accessible device list drive the same
fictional exercises. Alarm and fault inputs are independent. Acknowledge, clear
the input and reset each simulated channel to finish. Rejected actions remain in
the event log. Restart clears this in-memory session. Text mode works without WebGL.
The model is an orbit view. Avatar navigation stays in the original hall.

## Implemented on feature/simulator-walkthrough

- Root Next.js 16.5.3 / React 19.3.1 / TypeScript / Tailwind CSS 4 application.
- Homepage link and direct `/simulator` entry; client-loaded Three.js runtime.
- Original training hall and two original articulated mannequins, selected before loading.
- Named Idle / Walking / Running clips, crossfades and speed-scaled animation.
- Capsule/octree collision, grounded spawn, bounds recovery, doorway and solid station.
- Follow camera, drag rotation, wall shortening, reset view, return-to-spawn/reset.
- Desktop controls, touch joystick and separate look input; pause/focus input clearing.
- Fictional station inspection, completion/reset, accessible text alternative.
- Explicit loading, failed-resource retry, and unsupported-graphics guidance.
- Task/configuration/collision tests and desktop/touch browser checks.

See [walkthrough](10-WALKTHROUGH.md) for exact verification and limitations.
Status applies to this feature branch until its PR is merged.

## Preserved inputs

- `_/PSU VR - Demo/`: unchanged Vite reference, source/assets/license.
- Current TDSA floor plan, Blender/GLB study and Study 01 handoff.
- Installed socket.io, gsap, nipplejs and zustand do not imply active integration.
  The walkthrough needs no backend, global store or additional 3D framework.

## Proposed / not implemented

Study 01 avatar navigation, realistic equipment, approved device locations, assessments, LMS, enrolments, authentication, persistence,
multiplayer, production integration and VR.

## Unverified / remaining risks

Physical Android performance and usability, production readiness, external asset
reuse clearance, measured TDSA building scale/doors/collision, and SME curriculum
approval. This orientation makes no accreditation or compliance claim.
