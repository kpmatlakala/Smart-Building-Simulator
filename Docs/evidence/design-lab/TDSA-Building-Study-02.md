# TDSA Building Study 02 | Prompt for the floor-plan and 3D chat

Continue the floor-plan work on [Smart Building Simulator](https://github.com/kpmatlakala/Smart-Building-Simulator). Own the spatial model, furnishings, character fit and navigation checks for this task. Keep the LMS, lesson content and fire simulation rules intact. Read AGENTS.md and the relevant Docs first. Inspect the current branch and local changes. Work on a separate study branch from the latest compatible walkable version. Keep Study 01 available for comparison and leave the PSU reference archive untouched.

## Goal

The entrance-to-server route feels compressed. The boardroom should have exactly ten seats, four on each long side and one at each end, at the current side-chair spacing. Determine how much of the problem comes from the camera, furniture or actual room depth. Preserve credible dimensions. Do not scale the whole scene or shrink the character to gain clearance.

## Establish a baseline

The following observations come from the design-remix branch at 46d0bc2. Check them against your working version before editing. These are provisional model dimensions, not site measurements or building regulations.

- Use metres, Y up and positive Z toward the entrance. Start at public/TDSA_FloorPlan_v0.3/, public/simulator/tdsa.json and src/features/environment/rooms.ts. Check the reference plan, Blender source, GLB, visual transforms and collision model against each other. Record the actual path length and door widths. The spawn at Z 9.25 and server walk point at Z −7.10 are 16.35 m apart in depth only.
- Capture the same views from the entrance, boardroom doorway, Reception, rear lobby, kitchen and server room. Compare first and third person with the same pose, direction, viewport and field of view. Record follow-camera obstruction distance. Retain the original framing as a comparison.
- The human models target 1.72 m and 1.68 m. Sampled idle poses reach approximately 1.71–1.72 m and 1.68–1.70 m. Check foot contact, stride, shoulder swing and hand clearance in idle, walk and run. The controller is 0.60 m wide and 1.70 m tall. At a model opening of 0.816 m it leaves only 108 mm each side when centred. Check jambs and open leaves before changing the controller.
- Inspect the fallback Engineer and Technician separately. Their neutral procedural geometry in avatar.ts places the head top near 1.81 m and leg ends near 0.18 m above the origin. Give them grounded feet and align their visible height with the registry. Confirm each rendered pose from a side view with a metre grid. Keep human proportions independent of the mannequins.

## Compare three alternatives

1. Keep the current envelope and furniture. Compare the 2.25 m follow arm and 68° vertical field of view with a stable first-person view at approximately 1.61 m or 1.57 m, depending on avatar. Keep first-person head bob off. If the learner patch is present, use its view switch. Also compare 60° and 68° at identical positions. Record any near-wall clipping and sudden camera jumps.
2. Keep the outer footprint. The sofa intersects the straight entrance sightline at X 0.38. Try moving or rotating the entire sofa group and check the coffee table, lobby turn, door swings and kitchen-to-server approach. Preserve the route between rooms. As a separate comparison, rotate the ten-seat table 90° along the wider boardroom axis, then check the display, window and door. Do not assume this represents the actual site.
3. Preferred study if the table keeps its current orientation. Test roughly 1.45–1.60 m of additional clear depth in the front bay along Z. Keep the boardroom display wall and the rear of the building fixed for the first comparison. Extend the entrance passage and reconcile the adjacent classroom, bay window, entry step and forecourt. Review every joint in plan and section. If verified plans constrain the footprint, preserve those dimensions and label any expanded alternative as a fictional training layout.

## Boardroom test

Study 01 contains seven seats, three on each side and one at the window end. The tabletop is 1.32 × 2.235 m. Preserve the 0.675 m centre spacing and add one pitch for a 1.32 × 2.910 m top. Keep the tabletop surface near 0.785 m and seat surfaces near 0.48 m. Use existing chair sizes and model all legs and backs.

- In table-local coordinates, place the four side rows at −1.0125, −0.3375, +0.3375 and +1.0125 m along the long axis. Retain the two side offsets of ±0.885 m. Put the end seats at ±1.6875 m on the centreline, facing inwards. Reposition table legs clear of knees.
- Preserving current end-chair offsets gives about 3.825 m from back to back. The existing centreline span from display face to bay sill is only about 4.20 m. Try 5.65–5.80 m clear between obstructions. That leaves about 0.91–0.99 m behind each centred end chair when tucked in. These are simulator design targets. Test actual pulled-back chairs, the doorway and a walking person. Increase clearance or change the layout if the route fails.

## Keep all representations aligned

Create a versioned source and export, update the floor plan and derived geometry together, rerun scripts/build-tdsa-runtime.mjs with the correct input and output paths, and verify the recorded model hash. Reconcile floor supports, ceiling edges, spawn, boundaries, signs, 13 room bounds and walk points, device coordinates, orientation station, interaction distances, orbit markers and cutaway image. Check for double-applied furniture corrections. Keep all device and zone information explicitly simulated.

Deliver a dimensioned before/after plan, matched eye-level comparisons, ten-seat count, clearance table and recommendation. Verify walking all 13 spaces, doorway transitions, collision, camera switches, device interactions, keyboard and touch, pause and reset. Run the project checks and document what remains unverified. Keep headset WebXR as a later, separate task with tracked eye height, real-world metre scale, comfort options and physical headset testing. Do not merge or publish the study.
