# Phase 2B: Walkable TDSA building

**Implemented on feature/phase-2b-walkable-tdsa; pending PR review.**
Baseline: Phase 2 fire branch 68e708d, which includes orientation PR #3 and
fire PR #4. Neither earlier PR was merged when implementation began. This is
a stacked change targeting feature/phase-2-study-fire, not main or deployment.

## Experience

The primary /simulator environment is the supplied Study 01 building. Select
the male or female review avatar using its real animated 3D preview, enter at
the main entrance, and explore all thirteen named spaces. Engineer and
Technician mannequins and the original training hall remain selectable fallbacks.
Only selected assets load. No avatar service, credentials or personal data is used.

WASD/arrows move relative to the camera, Shift runs, and mouse drag rotates the
following camera. Touch uses a captured left joystick, separate look pointer
and Run toggle. Pause clears movement; its menu provides camera reset, position
reset, character selection and exit. Invalid positions recover to spawn. The
orientation text alternative and accessible fire device list remain available.

The engineering UI uses shared CSS tokens and square surfaces following the
supplied Docs/StyeGuide.md: red actions, neutral structural surfaces, gold focus
indicators. Circular geometry remains only where functional (the joystick).
Building materials remain architectural rather than recoloured to match UI.

## Assets and provenance

| Asset | Facts | Use in this branch |
| --- | --- | --- |
| TDSA Study 01 GLB | public/TDSA_FloorPlan_v0.3/TDSA_Study_01.glb; 1,284,228 bytes; 787 meshes; 17 material groups; no image textures | Primary building; source unchanged |
| Floor-plan PDF/SVG/PNG, Blender and handoff | Supplied project design inputs | Coordinate, doorway and room inspection; originals unchanged |
| asian_male_animated.glb | public/psu/models; 3,497,884 bytes; nine meshes; 65 joints | Ready Player Me character credited by preserved PSU README |
| asian_female_animated.glb | public/psu/models; 5,784,844 bytes; nine meshes; 82 joints | Same development scope |
| Draco decoder | Existing public/psu/draco/gltf files | Local decoding, preserving supplied files/notices |
| Hall/mannequins | Existing procedural geometry and animation | Explicit fallback; original builders retained |
| Labels and equipment placeholders | Runtime-generated geometry and text | TDSA room identifiers and explicitly simulated equipment |

The owner explicitly authorized the supplied male/female assets for
**non-commercial development** while preparing original characters. This is the
scope of this review build, not a claim of commercial redistribution clearance.
Model-specific animation/licence records were not supplied. Before commercial
release, replace these with owned/cleared characters or obtain and record the
necessary rights. See the preserved archive README credit to
[Ready Player Me](https://readyplayer.me/) and its LICENSE.md for Andrew Woan's
MIT software attribution; software attribution does not establish model rights.
No PSU campus, video, music, external avatar service, microphone or webcam is used.
The archive under _/PSU VR - Demo/ is unchanged.

Source GLB SHA-256:
4d84f7cab057acc28b9cf8670a34b9f256ddd21324e5b58d3e556faf6986aa88.

## Coordinates and architectural inspection

Metres, +Y up, front at +Z. The supplied SVG transforms as
x=(svgX-540)*0.015 and z=(svgY-750)*0.015. Source bounds are
x [-6.8925,6.8925], y [-0.32,2.851], z [-8.6625,9.0075].
Indoor floor is y=0, toilet finish approximately +0.006, patio +0.012 and
yard/forecourt -0.06. Source walls are approximately 2.825 m high, caps to
2.851 m, interior thickness 0.165 m and outer thickness 0.225 m. Typical
door clear width is approximately 0.816 m after jambs; the main opening is
wider. The controller capsule is 0.6 m diameter and approximately 1.7 m high.
These are model-derived measurements, not a surveyed or approved building record.

The original study has **no ceilings**. Runtime ceiling slabs at y=2.825
provide a provisional visual/camera boundary. Source open door leaves remain
open and solid. Forecourt ground and low perimeter guards are runtime additions.
There is no jump, door-opening or stair mechanic.

## Collision and runtime representation

Run node scripts/build-tdsa-runtime.mjs from the project root to regenerate
public/simulator/tdsa.json after reviewing source changes. The generator derives
a total of 635 simplified AABB solids from supplied mesh bounds and floor support,
provisional ceilings, forecourt and perimeter protection. It records the source
hash, local model URL and furnishing correction. These are not inferred from room
anchors. Review regenerated geometry and rerun navigation checks after any edit.

Visual primitives are normalized to non-indexed position/normal geometry and
batched by material. This handles the source's mixed primitive formats while
retaining finishes. Glass is transparent; furnishings, open leaves and jambs
remain visible. Visual and collision transforms apply the same correction data.
Walls, glazing, leaves, columns and solid furniture block the capsule.
The octree is built once per scene and collision geometry is then disposed.

The existing controller uses gravity and collision substeps up to 120 Hz.
TDSA movement adds bounded acceleration/deceleration (16/24 m/s²), 1.8 m/s walk
and 3.5 m/s run. Large frame deltas are capped at 50 ms. Camera clearance uses
nine orientation-aligned near-plane probes against the same octree, including
ceilings, then shortens the arm immediately on obstruction. A full swept-volume
camera remains a possible future improvement. The camera can move close and hide
the avatar in confined places; narrow corridors are not an open-world camera space.

### Required design review / Blender corrections

- The Reception coffee table caused a roughly 0.67 m pinch point. Runtime moves
  only Coffee table by [-1,0,-0.25] in both visual and collision representations.
  Walls, door openings and source assets are unchanged. Approve or revise its
  eventual Blender placement before using this as a finalized building model.
- Classroom 1's supplied reference point lies within the expanded chair bounds.
  Its source anchor stays recorded, but traversal uses a safe aisle point
  [1.85,0,3.85]. Room labels are references, not guaranteed standing locations.
- Add reviewed ceilings, collision meshes, doorway clearances and accessible
  thresholds to a future source revision. Confirm actual dimensions with the
  designer. Equipment positions and signage here are fictional training proxies.

## Room registry

src/features/environment/rooms.ts contains plan-aligned rectangles and source
reference points. The entry walking point is centered within the narrow passage;
Classroom 1 has a separate safe aisle point, and Server room has a separate
approach point to avoid standing inside its training marker. Toilet and patio
rectangles take precedence over enclosing lobby/yard areas.

| Space | Registry ID |
| --- | --- |
| Main entrance / entrance passage | entry (outside forecourt reports Main entrance) |
| Reception | reception |
| Boardroom | board |
| Classroom 1 / Classroom 2 | class-01 / class-02 |
| Work space | work |
| Server room | server |
| Kitchen | kitchen |
| Ladies' / Gents' room | ladies / gents |
| Rear lobby | lobby |
| Patio / Backyard | patio / yard |

## Character and resource architecture

characters/registry.ts holds model URLs, identifiers and target height.
characters/assets.ts provides abortable same-origin fetch, bounded 20 MiB byte
cache, local Draco decoding and GPU disposal. A failed parse evicts cached bytes
so Retry can fetch again. Parsed scenes are never shared across mixers.
characters/character.ts normalizes height/ground offset inside a wrapper,
preserves the imported skeleton and binds exact clip names Idle, Walking and
Running. Other embedded clips (Dancing, Jump, Waving) are unused. Male uses
mixamorig-prefixed joints; female does not. No bone-name retargeting is assumed.
Movement crossfades over 0.22 s, scales playback to speed and turns smoothly.

Preview and scene each own their renderer/mixer. Exit, retry, character change
and route effect cleanup abort fetches, cancel frames, disconnect observers and
listeners, and dispose geometry/materials/textures/skeletons/decoder/renderer.
Next.js Cache Components retains DOM through Activity, so a retained canvas's
context is reusable rather than force-lost. On return, the scene rebuilds at
spawn; the shared layout retains fire progress for that browser visit.

## Training interaction architecture

interactions/registry.ts combines the configured orientation station with
MCP-01 Reception and SD-02 Server room from the existing fire registry.
The nearest in-range visible object supplies the prompt (fire range 1.9 m).
E or Inspect opens the matching device in WalkExercise; the device-list button
offers the same exercises without navigation. Placeholder meshes are labelled
SIMULATED and are not a real installation layout.

The original pure fire/scenario.ts rules are unchanged. A React provider in the
/simulator layout shares deterministic state between the walking panel and the
existing /simulator/fire orbit/text view. Alarm/fault, acknowledge, clear input,
reset, rejected action feedback, event log and restart retain their behavior.
Closing the panel resumes exploration. Reload ends the in-memory session.
No assessed result, live equipment connection or compliance assertion is made.

## Performance and verification

See [review evidence](evidence/phase-2b/README.md) for final command results,
screenshots and measured software-rendered browser samples. Desktop 60 FPS and
Android 30 FPS remain targets, not verified physical-device achievements.
The initial software-rendered run was slow and exceeded its long full-tour
time budget; adaptive quality now drops pixel ratio and disables shadows under
sustained low frame rate. Headless SwiftShader results are not hardware benchmarks.

Building geometry is material-batched. Only the chosen character is decoded.
Desktop begins with 1024 px shadows; coarse pointers disable them. Pixel ratio
starts capped at 2 desktop / 1.5 touch, then reduces toward 0.75 under sustained
slow frames. Animation and motion updates stop when paused/hidden; lightweight
rendering continues. Physical Android GPU, thermal and memory profiling remains
Unverified. Inspect Controls & session for current draw calls, triangles and FPS.

## Known limits and next steps

- This is an architectural study and training prototype. Approve the runtime
  furnishing, ceiling, collision and equipment decisions with design/SME reviewers.
- Furnishings are reused from the supplied building; back rooms remain sparse.
  Device meshes are clearly labelled placeholders, not product-accurate models.
- Narrow doorway turns and near-wall views warrant physical touch-device review.
  Small thresholds use continuous floor support, not a general step controller.
- Room detection is rectangular at boundaries; it is not a navigation mesh.
- Progress is in memory. Accounts, persistence, LMS, assessments, multiplayer,
  instructor sessions, VR, live systems and further equipment domains are deferred.
- Replace review characters with owned technical/PPE avatars, then profile those
  assets on actual target Android and desktop hardware before a release.
