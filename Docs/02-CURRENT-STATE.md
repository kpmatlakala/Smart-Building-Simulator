# Current state — simulator V0.1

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

Study 01 building integration, realistic equipment, deterministic fire/fault
simulation, assessments, LMS, enrolments, authentication, persistence,
multiplayer, production integration and VR.

## Unverified / remaining risks

Physical Android performance and usability, production readiness, external asset
reuse clearance, measured TDSA building scale/doors/collision, and SME curriculum
approval. This orientation makes no accreditation or compliance claim.
