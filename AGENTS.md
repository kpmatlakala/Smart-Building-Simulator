<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->


## TDSA BMS project collaboration rules

Before substantial work read `Docs/README.md`, `Docs/02-CURRENT-STATE.md`, `Docs/03-ARCHITECTURE.md`, and `Docs/08-AGENT-HANDOFF.md`. This repository is a Next.js-based simulator with a **planned** dedicated BMS LMS; do not describe LMS features as implemented. Preserve `_/PSU VR - Demo/` as legacy reference and do not modify it without explicit scope. Keep 3D rendering, deterministic simulation rules, and server-side assessment validation separate. Protect learner data and credentials; check licenses before reusing assets. Work through scoped branches and PRs; update Docs, tests and decisions with changes. The repository is the shared cross-agent source of truth, not private chat history.
