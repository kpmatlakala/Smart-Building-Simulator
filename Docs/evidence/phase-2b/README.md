# Phase 2B verification evidence

Recorded 2026-12-26 on Windows, Node 22.20, production Next.js build,
Chromium 161.0.8219.4. Tests own loopback port 3106; no public deployment.
This is the feature/phase-2b-walkable-tdsa review build based on 68e708d.

## Results

| Check | Result |
| --- | --- |
| npm run lint | Passed |
| npm run typecheck | Passed, regenerated Next.js route types |
| npm test | Last completed run: 20 passed, including physical capsule traversal to all thirteen rooms |
| npm run build | Passed, homepage and both simulator routes prerendered |
| npm run test:browser | Full run: 22 passed, 1 timing-sensitive hall test failed, 3 intentional skips |
| npx playwright test walkthrough.spec.ts --grep 'wall blocks movement' | After correcting keyboard alignment in the test: 2 passed, desktop and touch |
| git diff --check | Passed |

Across the full run and focused rerun, all **23 applicable browser cases** have
a passing result. This is not a claim of a fresh all-green full-suite run after
the test-only correction. The full suite took 11.9 minutes; the TDSA keyboard
tour passed in 7.6 minutes. Three intentional skips cover platform-specific
touch movement checks on desktop and the full desktop tour on touch.

The hall failure overshot its doorway alignment during delayed software-rendered
telemetry (z=-1.518 at the wall). The corrected test releases short keyboard
inputs and confirms alignment within the actual opening before crossing. It
does not bypass collisions or move the character through a test API.
An earlier full TDSA tour exceeded its time budget before adaptive-shadow fallback
was introduced; the final tour completed all thirteen spaces.
The first model smoke test also exposed mixed indexed/non-indexed geometry;
the adapter now normalizes primitives before material batching.

A repeat of the unit command was declined after the earlier 20-test pass.
It was not reissued. Final production build, standalone typecheck, lint and
browser checks completed; no unresolved source failure was observed.
Dependency synchronization encountered a Windows native SWC file lock during
npm ci; npm install --ignore-scripts --no-audit --no-fund completed without
changing package.json or package-lock.json. No dependency was introduced.

## Browser coverage

- Both supplied human characters load with real 3D selection previews and ground
  safely in the primary TDSA scene; original mannequins/hall still load.
- Real keyboard traversal follows collision-clear paths through entrance passage,
  Boardroom, both classrooms, Reception, rear lobby, both toilets, Work space,
  Kitchen, Server room, Patio and Backyard. All room labels were asserted.
- E opens MCP-01 and SD-02 from proximity/visibility prompts. Both deterministic
  exercises complete, return to exploration and retain state on the standalone
  fire route. The accessible device-list panel uses the same state.
- Touch joystick movement, cancellation, separate look input and no horizontal
  page scrolling; emulated Android layout and device-panel persistence.
- Original orientation walk/run/idle, pause/blur, wall/doorway/station collision,
  camera rotate/reset, text outcome, modal keyboard focus and reset remain covered.
- Building/character HTTP failures show errors; retry and explicit original-asset
  fallback recover. Unsupported WebGL still offers text orientation.
- Character switches and route transitions exercise cleanup/reinitialization.
  This is functional coverage, not a prolonged GPU memory/leak profile.

## Measured software rendering

Short requestAnimationFrame samples start after 8 seconds of warm-up, with the
female character idle at the main entrance. These are repeatable review samples,
not controlled hardware benchmarks or representative whole-building averages.

| Project | CSS viewport | Sample duration | Mean frame callback rate | Render scale | Shadows | Draw calls | Triangles |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Desktop Chromium | 1440 x 900 | 5.09 s | 7.27 FPS | 0.75 | false | 57 | 30932 |
| Pixel 7 Chromium emulation | 412 x 839 | 5.01 s | 15.98 FPS | 0.75 | false | 53 | 30914 |

Chromium used **SwiftShader software rendering**. Suitable desktop 60 FPS and
Android 30 FPS remain targets; these measurements do not meet those targets.
Actual desktop/Android GPU performance, thermals, memory, touch ergonomics and
other browsers remain **Unverified**. Adaptive resolution/shadow fallback is
active. Do not infer physical-device performance from Chromium device emulation.
Raw samples: [desktop](desktop-chromium-metrics.json), [touch](touch-chromium-metrics.json).

## Screenshots

| Required view | Evidence |
| --- | --- |
| Welcome | [Welcome](welcome.png) |
| Character selection / actual 3D preview | [Selection](character-selection.png) |
| Male / female | [Male](male-character.png), [female](female-character.png) |
| Main entrance | [Entrance](main-entrance.png), [passage](entry.png) |
| Reception / equipment | [Reception](reception.png), [exercise panel](equipment-interaction.png) |
| Classroom | [Classroom 1](class-01.png), [Classroom 2](class-02.png) |
| Boardroom | [Boardroom](board.png) |
| Server room | [Server](server.png), [both fire exercises complete](fire-complete.png) |
| Exterior | [Patio](patio.png), [Backyard](yard.png) |
| Mobile | [Touch interface](mobile-interface.png) |
| Other rooms | [Lobby](lobby.png), [ladies](ladies.png), [gents](gents.png), [work](work.png), [kitchen](kitchen.png) |
| Preserved fallback | [Desktop hall](fallback/desktop-chromium-hall.png), [touch hall](fallback/touch-chromium-hall.png) |

Earlier evidence outside this directory remains the historical delivery record.
No source building/Blender, archived Vite reference, dependency manifest/lockfile
or pure fire scenario changes are included. Your local Docs/StyeGuide.md is
preserved unchanged and left outside the implementation commit.
The supplied human assets are restricted to the owner-authorized non-commercial
development scope described in [Phase 2B documentation](../../11-WALKABLE-TDSA.md).
