# Project charter

**Working name:** TDSA Smart Building Simulator & BMS Learning Platform (dedicated LMS).
**Sponsor/context:** The Data Science Academy (TDSA).
**Goal:** A web-first, mobile-aware technical learning environment where learners study building systems, practise in interactive 3D scenarios, receive feedback and accumulate auditable learning evidence.

## Product boundaries
- Dedicated BMS LMS within this product: course catalogue, modules, enrolments, progress, quizzes, practical assessments, instructor review and reporting.
- 3D simulator: building navigation, equipment interaction, event/fault scenarios, assessment instrumentation.
- Initial domain: fire detection and alarm systems; extend later to access control, asset protection and broader BMS.
- A future organisation-wide DSA LMS integration is **not designed or committed yet**; keep interfaces modular for future SSO, LTI, xAPI or API integration.
- Android and desktop browsers first; evaluate PWA after device testing. Native apps, multiplayer and VR are later options, not MVP commitments.

## Non-goals for MVP
No claims of accredited assessment automation, safety certification, code compliance, production building control, emergency-response reliability, native Unity builds or real hardware connectivity.

## Success measures (proposed)
Learner can enrol, complete a lesson, launch a scenario, submit a practical attempt, receive explainable scoring and resume progress. Instructor can review results. All event logs identify scenario version and learner attempt without leaking personal data.

## Open decisions
Hosting, identity provider, data residency, authoritative training curriculum, instructor workflow, accessibility targets and first floor-plan scenario require product-owner confirmation.
