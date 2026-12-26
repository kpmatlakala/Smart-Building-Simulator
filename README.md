# TDSA Smart Building Simulator

A Next.js / React / TypeScript / Three.js application for technical training.
V0.1 implements a single-player orientation at **/simulator**.

## Implemented

- TDSA welcome, two original animated mannequins, and an original training hall.
- Third-person walking/running, capsule collision, following/rotating camera.
- Keyboard/mouse and touch joystick with simultaneous movement and look.
- A fictional BMS practice station, completion/reset, and text inspection alternative.
- Loading progress, failed-loading retry, unsupported-graphics guidance.
- In-memory progress; no account or server connection required.

The supplied Westgate/Ready Player Me assets remain archived while their
individual reuse permissions are verified. The original hall/mannequins are the
fallback specified in the development brief. No archived assets are copied into
the active application. See [walkthrough and asset provenance](Docs/10-WALKTHROUGH.md).

## Run locally

Use Node.js **22.20 or later** (tests use TypeScript stripping).

```bash
npm ci
npm run dev
```

Open http://localhost:3000/simulator or use the homepage link. No environment
variables are required. A WebGL 2-capable browser is needed for 3D; the text
orientation works independently. A clean build downloads the existing Geist fonts.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Run the build first. Browser tests start the production Next.js app on loopback port 3105. They use Chromium
desktop and Pixel 7 touch emulation, not a physical Android device. Local reports
are ignored. Screenshots for review are under [Docs/evidence](Docs/evidence/).

## Controls

| Desktop | Touch / interface |
| --- | --- |
| WASD / arrows: move | Left virtual stick: move |
| Shift: run | Run toggle |
| Drag mouse: rotate camera | Drag the right scene area to look |
| E: inspect nearby visible station | Inspect button |
| Tab: leave canvas for interface | Large reset/view/pause controls |

Return to spawn also resets the orientation. Change avatar creates a fresh scene.
Text inspection provides the same orientation outcome without requiring navigation.

## Repository layout

- `src/app/`: App Router homepage and simulator route.
- `src/features/simulator/`: interface, renderer, controls, avatar, physics, task rules.
- `public/simulator/hall.json`: metre-based environment, collision solids, spawn and station anchor.
- `tests/`: task/configuration/collision tests and browser walkthrough tests.
- `Docs/`: current state, future architecture, verification and handoff.
- `_/PSU VR - Demo/`: preserved reference; not the active app.
- `public/TDSA - Floor Plan v0.3 and 3D Study 01/`: supplied design inputs.
- `Docs/handoffs/study-01/`: next building candidate.

## Release boundaries

This orientation precedes the roadmap's equipment milestone. TDSA building
integration, real equipment simulation, fire logic, fault scenarios, LMS,
authentication, persistence, multiplayer and VR remain **Proposed**.
Physical Android performance and asset clearance remain **Unverified**.
No deployment is included.
