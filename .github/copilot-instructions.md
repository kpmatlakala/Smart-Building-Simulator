# GitHub Copilot instructions — TDSA BMS

Read root `AGENTS.md`, `Docs/README.md`, `Docs/02-CURRENT-STATE.md`, `Docs/03-ARCHITECTURE.md`, and `Docs/08-AGENT-HANDOFF.md` before substantial changes.

Use the existing Next.js 16 App Router/React 19/TypeScript project. The legacy `_/PSU VR - Demo/` is reference-only; do not run or overwrite it as the active app. The BMS LMS is a **new planned capability**, not already present.

Keep 3D rendering separate from deterministic simulation state and server-validated assessment scoring. Preserve privacy, security, accessibility and mobile performance. Never invent curriculum compliance or implementation status. Prefer scoped PRs with tests and Docs updates. Respect Next.js-generated agent instructions and local version-specific documentation.
