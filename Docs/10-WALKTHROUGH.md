# V0.1 orientation walkthrough

Historical delivery record. The original hall/mannequins remain fallbacks; see [Phase 2B](11-WALKABLE-TDSA.md) for the current primary building, development asset decision and verification.

**Implemented on feature/simulator-walkthrough.** This is a fictional single-player
orientation, before the equipment milestone. No grades or learner records are saved.

## Experience and controls

Enter `/simulator`, choose Engineer or Technician and enter the hall. Follow the
teal markers along the central aisle to BMS-01. Within 2.7 m with line of sight,
E or Inspect opens the information card. Complete orientation or close and repeat.
Return to spawn resets task progress. Reset view only resets the camera.

WASD/arrows move, Shift runs, mouse drag looks. Touch uses a captured left stick,
a Run toggle, and a separate scene pointer for looking. Pointer cancellation,
focus loss, visibility changes and pause clear movement. Interface controls are
keyboard accessible; the station dialog traps Tab and restores prior focus.
The text alternative intentionally bypasses spatial eligibility and produces
the same in-memory orientation completion.

## Architecture and replacement boundaries

| File | Responsibility |
| --- | --- |
| `public/simulator/hall.json` | Environment ID, metre-based solids/transforms, spawn, bounds, camera and stable station ID |
| `config.ts` | Typed configuration parser and avatar choices |
| `solids.ts`, `world.ts` | Shared visible/collision solids; decorative meshes and labels |
| `physics.ts` | Capsule movement, gravity/substeps, world collisions, LOS and camera clearance |
| `avatar.ts` | Original mannequin builder and named animation clips |
| `runtime.ts` | Browser renderer, input, camera, loading and teardown |
| `task.ts` | Pure eligibility and completion/reset transitions |
| `Simulator.tsx` | Welcome, task/dialog, joystick, controls and feedback |

The avatar choice and task progress survive a recently cached Next.js route;
the 3D world is rebuilt at spawn when its effects reconnect.
The app imports the runtime only after entering; the Three.js runtime is never
created during SSR. Only the chosen mannequin is constructed. Render loops,
listeners, observers, animation actions, geometries, materials, textures and
renderer resources are disposed on exit, avatar change, retry and route effect cleanup.
Next.js Activity preserves the canvas across navigation, so its context is retained
for reuse; retry creates a fresh canvas.
Pixel ratio is capped at 1.5 for coarse pointers and 2 for desktop.

Visible solids are the exact collision source; decorative windows are panels,
not openings. The lab doorway is 2.2 m wide; the capsule is 0.6 m in diameter.
The station is solid. The spawn-to-station aisle is flat and unobstructed.
The hall deliberately has no stairs or jump control.

Camera clearance now uses nine orientation-aligned rays around the near plane. This is an approximation,
not a full swept-sphere camera solver; review tight corners for the future model.
A large frame delta is capped at 50 ms, with collision substeps at 120 Hz.
Render snapshots update the interface about six times per second.

A future GLB environment adapter should return visual geometry and a validated
collision octree using the same coordinate transform. Keep that adapter inside
the world layer; controls and task rules must not depend on Westgate mesh names.
Configuration alone does not yet implement arbitrary GLB loading.

## Asset provenance and clearance

| Component | Supplied evidence | Decision for this prototype |
| --- | --- | --- |
| Archived PSU VR software | Andrew Woan, MIT, copyright 2023; original LICENSE.md preserved | Inspected as reference; archive remains unchanged |
| Westgate environment meshes | Supplied archive; separate environment permission record not found | Not copied or loaded by active app; original hall substituted |
| Baked environment textures | Asset paths in Utils/assets.js and matching materials in World/Westgate.js; separate permission record not found | Not copied, hosted or bundled |
| Ready Player Me characters | Archive README credits Ready Player Me; model-specific licence/consent record not supplied | Not copied, hosted or bundled; original mannequins substituted |
| Archived animation clips | Embedded in both character GLBs; separate clip provenance/permission not established | Original generated clips substituted |
| Current hall, signs, station, UI and mannequin animation | Created in this implementation from primitive geometry, text and keyframes | Active prototype assets |

Inspection of both avatar GLB JSON chunks confirmed Dancing, Idle, Jump, Running,
Walking and Waving. Male: 3,497,884 bytes; female: 5,784,844 bytes; nine meshes each.
Both avatars and floor.glb, buildings.glb, collider.glb require
KHR_draco_mesh_compression. Westgate assembles multiple GLBs with paired baked
textures and a separate collider; buildings.glb alone is insufficient.
Any cleared GLB adapter must bind clips by name, bundle a compatible local Draco
decoder, set baked maps to sRGB with flipY=false, validate transforms and retain
required notices. No Draco runtime is needed by this procedural fallback.

No legacy server, avatar service, video, music, chat, microphone or webcam is used.
Preserving the pre-existing archive does not establish redistribution clearance.

## Verification

See the [recorded results and screenshots](evidence/README.md).
Automated browser tests use loopback only; there is no public preview or deployment.

Physical Android verification is **Unverified**. Chromium touch emulation checks
layout and pointer handling but cannot establish Android GPU speed, thermals,
battery behaviour or browser-specific input reliability.

## Study 01 / TDSA building conversion checklist — Proposed

The design team should supply and validate:

- Measured metre scale, floor elevations and ceiling heights against the source plan.
- The coordinate origin, +Y up, +Z entrance direction, front entrance and common transform.
- Clear door widths/heights, thresholds, corridor turns and capsule clearance.
- Walkable floor surfaces; steps/ramps and whether a step-up controller is required.
- Separate simplified collision geometry, closed barriers and openings aligned with visuals.
- Grounded spawn and reset anchors, unobstructed landing space and safe bounds.
- Camera clearance under ceilings, behind the learner and around narrow corners.
- Stable interactive object IDs, purposeful anchors and visible approach paths.
- Asset rights, texture compression, triangle/draw-call budgets and measured mobile load/render times.
- Desktop and physical Android traversal of every intended room, door and reset route.

Study 01's static GLB batches meshes by material (17 material groups; 16,484
triangles). Its 13 space anchors are navigation references; they do not define
collision boundaries, devices or alarm zones. The blank device review template
still needs design/SME review. Do not infer equipment placement or compliance.
