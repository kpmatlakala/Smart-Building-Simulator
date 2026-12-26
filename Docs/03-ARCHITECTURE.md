# Architecture: implemented simulator and proposed platform

## Implemented simulator boundary

The single-player controller/UI lives in src/features/simulator. Character assets/animation/preview, environment adaptation/room bounds and interaction selection have separate feature modules. A shared /simulator layout provider connects the walking panel and standalone fire view to the unchanged pure scenario rules. Rendering is not simulation state. No backend, accounts or assessment scoring exists. See [Phase 2B](11-WALKABLE-TDSA.md). The larger platform architecture below remains Proposed.


```text
Browser (desktop / Android)
  ├─ Next.js App Router: course UX, instructor UX, learner dashboards
  ├─ 3D scene: Three.js (optionally React Three Fiber after evaluation)
  └─ accessibility: text-based equivalent for critical tasks
           │
           ▼
  AuthN/AuthZ + typed server APIs
           │
     ┌─────┴────────┐
     ▼              ▼
LMS domain      Simulation domain
courses         building / equipment registry
lessons         scenario definitions & versioning
enrolments      deterministic event/state engine
attempts        actions, fault injection, scoring
progress        event records
     └─────┬────────┘
           ▼
  Relational database + private object storage
           │
           ▼
  Reporting / optional future LMS integration adapter
```

## Principles
- **Separation:** rendering is a view, not the source of truth for scenario state or assessment scores.
- **Determinism:** scenario seed, version, learner actions and scoring rubric must be replayable.
- **Security:** all grade writes validated server-side; least-privilege roles (learner/instructor/admin); authorization on every object.
- **Data protection:** apply POPIA principles, retention and consent requirements; avoid PII in analytics and client logs.
- **Resilience:** autosave attempts, handle interrupted mobile connections, make assessment submissions idempotent.
- **Accessibility:** keyboard operation, captions and non-3D alternatives for essential educational outcomes.
- **Performance:** lazy-load scenes, compressed GLB textures, device quality tiers and browser profiling.
- **Extensibility:** define LMS events independently of a future external LMS; do not prematurely select LTI/xAPI/SCORM.

## Proposed package boundaries
`src/features/lms/`, `src/features/simulator/`, `src/features/assessment/`, `src/features/auth/`, `src/lib/`, `src/components/`. Introduce incrementally, not as empty scaffolding.

## Proposed core entities
User, Role, Course, Module, Lesson, Enrolment, Scenario, ScenarioVersion, Equipment, Attempt, AttemptEvent, Rubric, Score, Completion. Schema/ORM selection pending.
