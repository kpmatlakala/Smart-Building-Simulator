# Dedicated BMS LMS — functional baseline

## MVP learner journeys
1. Sign in securely and see assigned courses.
2. Open a module with text, diagrams, video or downloadable references.
3. Complete a formative quiz with explanations.
4. Launch an assigned simulator scenario with instructions and safety disclaimer.
5. Perform interactions; see feedback; submit a scored attempt.
6. Resume learning and view progress, scores and completion.

## MVP instructor journeys
Create/publish course content, enrol learners, assign scenarios, review attempts and rubric evidence, export progress summaries and correct results through an auditable process.

## Roles
Learner: own courses/attempts. Instructor: assigned cohorts and assessments. Admin: course, access and system administration. Never trust client-provided role or score.

## Requirements to refine
- Course/module/lesson authoring and versioning.
- Question bank, attempt limits, pass rules and review workflow.
- Scenario assignment and rubric version pinning.
- Completion policy (quiz + practical + instructor sign-off if needed).
- Accessible mobile UI and low-bandwidth fallback.
- Audit log and privacy controls; no public learner data.
- Data export and backup/restore procedures.
- Future organisation LMS interoperability kept behind an adapter.

## Acceptance examples
A learner cannot see another learner's results. Refreshing a submitted attempt cannot create a second grade. Changing a rubric does not silently rewrite historical results. A disconnected device receives clear recovery guidance.

## Unresolved
Preferred auth, database, hosting, cohort structure, offline requirements, certification policy and whether external assessors need access.
