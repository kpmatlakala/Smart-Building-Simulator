# Learner home and first-person walkthrough

Review patch against feature/lms-bms-design-remix at 46d0bc2. Keep the design study at /design-lab for comparison. This change is local until reviewed and merged.

## Implemented in the patch

- / opens My learning. Search covers the available lesson and its three activities. Course outline identifies which lessons are planned. Practice labs and My progress have bookmarkable hash links.
- Lesson 00.01 offers an explanation, a 3D exercise with text fallback, and three formative checks. The home action changes to Resume or Review. Only answers affect lesson progress. In-memory progress is backed by sessionStorage when available. A browser tab is the lifetime of these practice answers. No learner identity or authoritative grade is attached.
- /simulator offers a first-person start option and a live view switch. Drag to look and use the existing keys or touch joystick to move. The camera uses a provisional eye offset of 110 mm below configured height with no avatar bob. First person hides the local mesh and retains the same player, interaction eligibility, fire state, collisions and spawn. Third person retains its previous default view.
- The new web image is an illustrative orthographic render of the supplied Study 01 GLB with a simplified material palette. The three activity illustrations are original inline vectors. The model, runtime coordinates, reference archive and fire logic are unchanged.

## Checks and limitations

Run npm run lint, npm run typecheck, npm test, npm run build, then npm run test:browser -- learner-home lesson-00-01 fire.spec design-lab with Playwright Chromium installed. Test the same journey on physical Android hardware before release.

The separate building study should verify character fit, reception sightlines, ten-seat boardroom circulation, navigation and derived coordinates before geometry is replaced. Dimensions, device placement and controls are educational approximations. Headset WebXR, server-backed enrolments, grading, publishing, cross-device progress and commercial avatar rights remain open.
