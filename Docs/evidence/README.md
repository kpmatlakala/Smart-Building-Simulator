# Verification evidence — 26 December 2026

Feature branch: feature/simulator-walkthrough; base dev at 59011e7.
Checks ran against the Next.js root application, not the archived Vite demo.

| Command / check | Result |
| --- | --- |
| npm ci | Passed against the original root lockfile before development |
| npm run lint | Passed |
| npm run typecheck | Passed; installed Next.js route generation plus TypeScript |
| npm test | 10 passed: task eligibility/completion/reset, config validation, grounded spawn, wall/door/station collision, LOS, camera arm and bounds recovery |
| npm run build | Passed; static / and /simulator routes |
| npm run test:browser | 13 passed; 1 intentionally skipped (touch-only test in desktop project); production server |
| Documentation links / whitespace | 18 local links resolved before final evidence links; git diff --check passed |
| Archived reference | git diff --exit-code -- '_/PSU VR - Demo/' passed; unchanged |

## Browser observations

Windows host, Chromium 161.0.8219.4, Playwright 1.66.1, configured SwiftShader software rendering.
Pixel 7 is browser emulation only. No physical Android device was available.

| Layout | Viewport | Scene preparation | Captured frame rate |
| --- | --- | --- | --- |
| desktop-chromium | 1440 × 900 | 0.13 s | 12 fps (instantaneous) |
| touch-chromium | 412 × 839 | 0.07 s | 30 fps (instantaneous) |

Scene preparation starts when the runtime initializes; it excludes initial Next.js
HTML/JavaScript/font transfer. Values use local procedural assets, not Westgate/Study 01.
Frame rate is an instantaneous observed sample, not an average or hardware benchmark.
Physics time is capped separately; the displayed FPS uses uncapped render elapsed time.
Software-rendered frame pacing varied. Hardware-accelerated desktop and physical Android
performance remain Unverified; do not infer mobile readiness from these samples.

Movement, run/idle transitions, door passage, wall blocking, station inspection,
completion/reset, keyboard dialog navigation, avatar changes, route return,
failed-loading retry and unsupported-graphics text completion passed.
The touch test sent simultaneous movement/look touches through Chromium's input API;
touch cancellation stopped movement and the narrow layout had no horizontal overflow.

## Captures

![Desktop training hall](desktop-chromium-hall.png)

![Touch layout](touch-chromium-hall.png)

Raw session observations: [desktop](desktop-chromium-metrics.json), [touch](touch-chromium-metrics.json).

## Resolved during testing / remaining limitations

- Initial type errors were corrected: typed environment parsing, pointer event names and explicit TypeScript test imports.
- Next.js Cache Components preserves canvases while disconnecting effects. Cleanup now releases renderer resources without forcing the reusable context closed; retry replaces the canvas.
- Doorway sampling and the browser alert locator were corrected; final production reruns passed.
- Unsupported WebGL shows a text alternative, with explicit completion feedback.
- Node's type-stripping tests emit a module-type warning; Playwright emits a NO_COLOR/FORCE_COLOR warning. Neither failed checks.
- Original environment/mannequins substitute for uncleared reference asset components; no GLB decoder or archived assets are active.
- Five camera rays approximate near-plane clearance; tight corners and a future imported environment need further camera testing.
- Physical Android, other browsers, real equipment, LMS, multiplayer, persistence and deployment were not verified or implemented.

See [walkthrough and conversion checklist](../10-WALKTHROUGH.md).

Current Phase 2B building/characters: [review evidence](phase-2b/README.md). Earlier captures above remain the historical orientation record.
