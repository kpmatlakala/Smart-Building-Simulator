# LMS + BMS visual remix

**Proposed design direction, 29 December 2026.** An isolated, interactive concept
is implemented at `/design-lab` on `feature/lms-bms-design-remix`. This is a UI
study, not an implemented LMS, publishing workflow or assessment system. Existing
lesson, simulator and fire rules are unchanged by this study.

## Product idea

**The building is your classroom.** Connect a focused lesson to a building
activity, then ask the learner to explain what happened. Keep the same lesson,
room and device language across the learning and simulation workspaces.

| Supplied reference | Pattern to remix | TDSA application |
| --- | --- | --- |
| Session launcher / mode tiles | Direct entry into distinct activities | Clear learning, studio and authoring destinations; defer instructor hosting and multiplayer |
| Dark simulation workstation | Central scene with contextual inspection | Building Studio with a large building view, selected device and visible lesson objective |
| Light automotive engineering studio | Precise labels, numbered panels and action sequence | Technical identifiers, view metadata and a three-step signal trace |
| Building-management cutaway | Spatial context and subsystem inspection | Supplied TDSA Study 01 render and optional existing interactive 3D renderer |
| Learning content catalogue | Quiet navigation and readable course cards | Learning Hub organised by the BMS pathway |
| Question editor | Outline, focused content editing and preview | Lesson Builder with briefing, building activity and knowledge-check blocks |

References are the screenshots supplied by the user in chat. No source files,
logos, photos, code or third-party UI assets from them have been imported. Asset
reuse rights are not established by a screenshot. New icons and course graphics
are code-native vectors/CSS. The building image and GLB are the existing supplied
TDSA assets; their existing provenance and architectural limitations still apply.

## One identity, three workspaces

- **Learning Hub:** warm white and light grey surfaces, a cutaway-led feature,
  focused pathway cards, a search field and a clear entry into the first activity.
- **Building Studio:** architectural canvas, charcoal inspector, square equipment
  selections and a sequential signal explanation. Show the learning objective
  alongside the selected device. Use red for active steps and actions, with
  explicit text for alarm/fault indications.
- **Lesson Builder:** lesson outline on the left and one editable block at a time.
  Connect the objective, scenario and knowledge check. Distinguish instructor
  authoring from learner navigation in the eventual authenticated product.

Follow [TDSA's existing style guide](StyeGuide.md): red `#C8102E`, black,
charcoal, white, grey and silver; restrained attention accents; square corners;
strong sans-serif headings and monospaced technical metadata. Warm neutral
surfaces in this experiment are local concept variations, not a replacement
for the application-wide design tokens.

## Interactions available in the concept

1. Switch between the three workspaces using the persistent navigation.
2. Filter the proposed learning pathways by title or category.
3. Select MCP-01 (Reception / alarm) or SD-02 (Server room / fault). Advance or
   replay an illustrative device → local fire panel → read-only BMS trace.
   Selecting another device starts its trace again.
4. Load the existing Study 01 orbit renderer on demand. Select projected device
   labels, reset the camera, or return to the static render. The adjacent device
   list and signal trace work without WebGL.
5. Edit the sample lesson title/objective and preview the temporary draft. Switch
   briefing, building-activity and sample-question blocks. No save, publish,
   enrolment, grading or account action is offered.
6. Open the existing lesson or simulator using explicit links.

These interactions live only in React component state. There is no storage,
network mutation, learner identity, real equipment telemetry or assessment.
The signal trace is display-only; it does not call the fire scenario engine.
The 3D view dynamically imports the existing renderer and disposes it on unmount.

## Mobile and accessibility direction

On smaller screens the side rail becomes a compact labelled-for-assistive-tech
navigation bar. Cards, the inspector, trace and editor stack vertically. Use
native buttons/links/fields, a skip link, visible focus, text status labels and
a live description of the selected trace step. Pointer-driven 3D remains optional;
the device list and trace provide the equivalent conceptual information.
Keep controls at least 44px where practical. Physical Android and assistive
technology validation remain separate future checks.

## Implementation boundary and next task

The screenshots inspire information hierarchy and interaction patterns. Do not
turn a course card into a completion claim, a device click into an assessment,
or a future host button into a multiplayer claim. The eventual role-based LMS
must implement authorisation, versioning, persistence and server assessment
validation separately from this view and the 3D renderer.

Next smallest task after design review: adopt the selected learning/studio shell
around Lesson 00.01, preserving its real formative checks, accessible alternative
and return-to-lesson path. Review mobile layout before extending the course
catalogue or building instructor authoring.

## Review handoff

- **Implemented:** `src/app/design-lab/page.tsx` and
  `src/features/design-lab/`; no new dependency or root-page change.
- **Not implemented:** production LMS, authentication, saved progress,
  publishing, formal assessment, multiplayer, instructor hosting or live BMS.
- **Decision:** isolate the remix for review; preserve pre-existing uncommitted
  lesson work. ADR-009 records this as a proposed visual direction.
- **Validation:** see the verification record below for checks run on this branch.
- **PR/deployment:** local review branch only; no remote PR, merge or deployment.

## Verification record

- `npm.cmd run typecheck`: passed.
- `npm.cmd test`: 23 tests passed, including the pre-existing lesson checks.
- `npm.cmd run build`: passed. The initial restricted run could not download
  the existing Google fonts; the network-enabled retry passed. A subsequent
  build after the mobile-label adjustment also passed.
- Targeted ESLint on the concept route, feature and browser spec: passed.
- `npm.cmd run lint`: blocked by the pre-existing
  `react-hooks/set-state-in-effect` error at `src/features/lms/Lesson0001.tsx:41`.
  That unfinished lesson file was not changed in this task.
- `npm.cmd run test:browser -- tests/browser/design-lab.spec.ts`: **6 passed**,
  Chromium desktop (1440 × 900) and Pixel 7 touch emulation. Covers pathway
  filtering/empty results, signal-step reset on device selection, draft preview
  and reload reset, viewport overflow in all workspaces, on-demand 3D loading,
  projected device selection and disposal back to the static render. The first
  restricted run passed its checks but stalled at server cleanup; the final
  unrestricted run completed successfully in 26.3 seconds.
- Inspected desktop/mobile screenshots of all three workspaces; mobile navigation
  has visible labels as well as accessible names. Screenshots are saved in
  [review evidence](evidence/design-lab/README.md).
- No real-device performance, formal assistive-technology audit or grade/security
  validation is claimed for this visual study.
