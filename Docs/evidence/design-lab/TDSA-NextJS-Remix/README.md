# TDSA learner home and camera switch

This is a review patch for kpmatlakala/Smart-Building-Simulator. The tested base is feature/lms-bms-design-remix at 46d0bc2b7cbdda2d0712e826b2b19067164ed5da. The patch depends on the lesson, simulator and design study already on that branch. The older main starter lacks those files.

## Try it on a clean branch

Extract this bundle outside the repository. From your existing repository, inspect git status and preserve local edits. Use a separate worktree to compare the two versions without affecting your current checkout. Adjust the path to the extracted patch.

```sh
git fetch origin feature/lms-bms-design-remix
git worktree add -b feature/learner-home-walk ../TDSA-review 46d0bc2b7cbdda2d0712e826b2b19067164ed5da
cd ../TDSA-review
git apply --check /path/to/learner-home.patch
git apply /path/to/learner-home.patch
npm ci
npm run dev -- --port 3110
```

Open [My learning](http://localhost:3110/) and compare it with the [original design study](http://localhost:3110/design-lab). Choose **Explore the building**, select an avatar and check **Start in first person**. Switch views while standing in the same position. Use WASD or the touch stick to move, drag to look, and use Pause to reset. For a lightweight lesson, choose **Start lesson** and **Start text activity**.

The patch is the preferred way to apply all 21 files including the new WebP. The changed-files archive provides the same files for individual review. Avoid applying both or overwriting more recent local work. If the working branch has advanced, compare the diff first and bring forward any newer changes.

## Scope

The learner home, session answers and first-person camera work locally. The separate design study remains available. Publishing, accounts, a grade database and headset support are outside this patch. The model and device coordinates are unchanged. The separate Study 02 prompt covers proposed geometry changes. The supplied human models retain their existing development-only restrictions and are not bundled here.

## Validation

Run npm run lint, npm run typecheck, npm test and npm run build. With Playwright Chromium installed, run the four focused suites using the command below. The remaining full traversal and fallback suites are separate checks for a full release review.

```sh
npm run test:browser -- learner-home lesson-00-01 fire.spec design-lab
```
