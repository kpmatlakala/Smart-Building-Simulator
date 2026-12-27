# TDSA Smart Building Simulator

A Next.js / React / TypeScript / Three.js technical training prototype.
**Phase 2B** adds the walkable TDSA Study 01 building to the orientation and
fictional fire exercises. This feature branch is pending review, not deployed.

## Implemented

- Real animated male/female character previews, walking/running/idle and selection.
- Main entrance spawn, thirteen named spaces, capsule collision, furniture and
  camera obstruction handling, keyboard/mouse and touch controls.
- In-world MCP-01 Reception and SD-02 Server room interactions, sharing the
  existing deterministic fire exercise with /simulator/fire and its device list.
- Pause/reset/character change, loading/retry, original hall/mannequin fallbacks
  and accessible text alternatives. Progress lasts only for the browser visit.
- Shared red/neutral engineering UI tokens and square surfaces.

The supplied Ready Player Me characters are used only for owner-authorized
non-commercial development review while original characters are prepared.
See [implementation, assets and architectural corrections](Docs/11-WALKABLE-TDSA.md).
The source building and archived Vite reference remain unchanged.

## Run locally

Use Node.js **22.20 or later** (tests use TypeScript stripping).

    npm ci
    npm run dev

Open http://localhost:3000/simulator. No environment variables or backend are
required. WebGL 2 is required for 3D; text orientation and the fire device-list
alternative work independently. A clean build downloads the existing Geist fonts.

## Verify

    npm run lint
    npm run typecheck
    npm test
    npm run build
    npx playwright install chromium
    npm run test:browser

Build first. Browser checks own a production server on loopback port **3106**
(the port must be free) and use Chromium desktop and Pixel 7 touch emulation.
They do not establish physical Android performance. The full keyboard tour
takes several minutes on software rendering. Reports are ignored; review
screenshots and recorded results are in [Phase 2B evidence](Docs/evidence/phase-2b/README.md).

Regenerate reviewed runtime collision data after changing the source:

    node scripts/build-tdsa-runtime.mjs

Then inspect the diff and rerun all checks. Do not assume source room anchors
are safe standing points or collision boundaries.

## Controls

| Desktop | Touch / interface |
| --- | --- |
| WASD / arrows: move | Left virtual joystick: move |
| Shift: run | Run toggle |
| Mouse drag: rotate camera | Drag scene separately to look |
| E: inspect nearby visible object | Inspect button |
| Tab: leave canvas | Device list offers navigation-free exercises |
| Pause menu | Resume, reset camera/position, change character, exit |

Reset position also resets orientation; it preserves the fire exercise.
Restart exercise resets fire progress. Reload ends the in-memory session.

## Repository layout

- src/app/: Next.js routes and shared simulator session layout.
- src/features/simulator/: UI, input, physics and orientation rules.
- src/features/characters/: registry, local asset loading, animation and preview.
- src/features/environment/: room registry and Study 01 runtime adapter.
- src/features/interactions/: proximity/visibility interaction registry.
- src/features/fire/: existing deterministic alarm/fault rules and exercise UIs.
- public/simulator/: original hall and generated TDSA runtime configuration.
- public/TDSA_FloorPlan_v0.3/: preserved architectural source inputs.
- public/psu/: supplied reference assets; only selected character/decoder assets load.
- _/PSU VR - Demo/: preserved reference, not the active app.
- Docs/: current state, verification, decisions and future proposals.

## Release boundaries

LMS, authentication, persistence, formal assessment/certification, multiplayer,
VR and live BMS connections remain **Proposed**. Commercial character clearance,
architectural approval and physical-device validation remain outstanding.
There is no accreditation, installation-compliance or production-readiness claim.
