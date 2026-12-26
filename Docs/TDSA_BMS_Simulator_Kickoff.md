# TDSA BMS Simulator | Development kickoff

You are the implementation lead for The Data Science Academy's independent Smart Building Simulator. Work in [kpmatlakala/Smart-Building-Simulator](https://github.com/kpmatlakala/Smart-Building-Simulator). Start from the latest `dev` and open a focused PR back into `dev`. This brief updates the earlier instruction to start from `main` and load the TDSA building first. Implement the working prototype, test it and show the result.

## The first learner experience

Build a single-player, third-person walkaround at `/simulator` in the existing Next.js application. Add a link from the home page. A learner chooses an avatar, enters the reference building, walks to a clearly marked practice station, inspects it and sees “Orientation complete”. They can reset and repeat without reloading. Use TDSA branding and an original interface. Keep the building and character replaceable.

Use the supplied Westgate environment and the two supplied animated avatars from the archived PSU VR demo as temporary review assets where permitted. This phase answers one question: can a learner move comfortably through a building and interact with a training object on desktop and Android? Defer the TDSA building swap to the next phase.

## Start with the actual checkout

1. Fetch and inspect `dev`, working tree status, open PRs and relevant tests. Preserve unrelated changes. Create `feature/simulator-walkthrough` from the current remote `dev`, or resume that branch if it already contains this work. Do not change upstream, fork settings or the default branch.
2. Read `AGENTS.md`, `README.md`, `.github/copilot-instructions.md`, `Docs/README.md`, the current state, architecture, roadmap, decisions, handoff protocol and references, plus `Docs/handoffs/study-01/README.md`. Review the root app, package lock and package scripts. Install from the root lockfile with `npm ci` and read the relevant installed Next.js guides under `node_modules/next/dist/docs/` before coding.
3. Give a short baseline and implementation plan, then proceed. Use the root App Router, React, TypeScript, Tailwind and existing Three.js dependencies. Prefer the simplest working solution. Check the installed types. Avoid introducing a framework, backend or global state store without a concrete need.

## Reference inspection and permitted reuse

Leave `_/PSU VR - Demo/` intact. Inspect its `README.md`, `LICENSE.md` and these files under `frontend/Experience/`.

- `Utils/assets.js` and `Utils/Loaders.js` describe the model and texture dependencies.
- `World/Westgate.js` assembles multiple GLBs with matching baked textures, glass and a separate collision mesh. Loading `buildings.glb` alone will not reproduce the environment.
- `World/World.js`, `World/Player/Player.js`, `World/Player/Avatar.js` and `Camera.js` demonstrate the control, collision and animation approach.

The archive contains Andrew Woan's MIT licence for the software. Its README credits Ready Player Me for characters. Record provenance and permissions separately for the environment, textures, characters and animation clips. Keep required notices. Use only supplied assets cleared for the intended use. Keep any local-only assets out of public commits, hosted previews and production bundles. If clearance is uncertain, use an original simple training hall or animated mannequin for the affected part and report the substitution. Continue development with the same interfaces. Do not copy the demo wholesale, modify the archive, launch its server, call the legacy avatar service or request webcam or microphone access.

## Build the smallest complete walkthrough

- **Scene loading.** Load the viewer on the client. Show progress, a useful error with retry, and a clear unsupported-device state. Load only the selected avatar and required environment resources. Configure a compatible Draco decoder locally. Both archived avatar GLBs, `floor.glb`, `buildings.glb` and `collider.glb` use Draco compression. Check baked texture alignment and colour space. Exclude demo video, chat and unrelated extras.
- **Character and camera.** The archived models are `public/models/asian_male_animated.glb` and `public/models/asian_female_animated.glb` relative to the demo directory. Inspect both in the checkout. Bind `Idle`, `Walking` and `Running` by clip name, crossfade on movement changes and avoid sliding. Keep the character visible with a smooth follow camera that shortens near walls. Provide a reset view and a return-to-spawn action.
- **Navigation.** Support WASD or arrows, Shift to run, mouse drag to look and E to inspect. On touch screens use a left virtual stick, right-side drag and large inspect/reset buttons. Support simultaneous movement and look. Clear stuck inputs on focus loss, touch cancellation and pause. Keep buttons keyboard accessible.
- **Collision.** Use a capsule against validated static collision geometry. For Westgate inspect `public/models/collider.glb` and the octree approach. Check that the collision and visible worlds share transforms. Verify a grounded, unobstructed spawn and a walkable route to the station. Prevent wall penetration and falling through floors. Recover from out-of-bounds movement. Avoid camera jumps on tab resume.
- **One practice task.** Place one clearly fictional, free-standing BMS training station on the verified route. Show “Find the practice station” and then “Inspect station” when in range with a clear line of sight. E or tap opens a short information card with the station name, its training purpose and a completion action. Include a keyboard-accessible task list and a text-based inspection alternative. Keep progress in memory. Label this exercise as simulated. No claim about real alarm equipment, installation locations or compliance.
- **Keep it swappable.** Define a small environment configuration for asset loading, model transforms, collision geometry, spawn, camera settings and training anchors. Keep avatar, controls, task state and UI independent of Westgate mesh names. Use stable IDs for interactions. Dispose animation loops, render resources, input listeners and joystick instances on unmount or retry. Cap pixel ratio on mobile and measure before further optimisation.

## Evidence required for the PR

- Run `npm run lint`, `npm run build` and relevant tests. Add focused tests for interaction eligibility, completion and reset. Record exact commands, failures and any checks you could not run.
- Test direct route entry, both avatar options, walking, running, turning, doorway clearance, wall collision, station interaction, keyboard navigation, reset, failed asset loading and retry. Navigate away and return to check for duplicate controls or render loops.
- Capture a desktop view and a narrow touch-layout view. Record device, browser, approximate load time and observed responsiveness. Distinguish actual Android testing from browser emulation. Mark physical Android verification pending if unavailable.
- Update the relevant Docs and README with setup, asset provenance, limitations and the revised sequence. Use Implemented, Proposed and Unverified consistently. Explain that this orientation exercise precedes the roadmap's equipment milestone. Open a PR into `dev` with screenshots, test results and remaining issues. Do not merge or deploy. If GitHub writes are unavailable, return a reviewable patch and PR text.

## End with the TDSA conversion checklist

Use the existing Study 01 handoff as the next environment candidate. Identify what the building-design team needs to supply or validate for the swap. Cover measured scale and ceiling heights, coordinates and front entrance, clear door widths, walkable floors, steps, collision geometry, spawn and reset locations, camera clearance, interactive objects and mobile performance. The static GLB batches meshes by material. Its 13 space anchors are navigation references. They do not define collision boundaries, devices or alarm zones. Record the checklist in the PR or Docs.

Stop after this playable orientation and handoff. Leave TDSA building integration, live equipment simulation, fire alarm logic, multiplayer, VR, authentication, persistence and LMS work for subsequent milestones.
