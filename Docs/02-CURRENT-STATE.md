# Repository audit — 2026-12-23

## Implemented / present on main
- Next.js 16.5.3 App Router, React 19.3.1, TypeScript, Tailwind CSS 4, branded starter page.
- Dependencies: three, socket.io/server and client, gsap, nipplejs, zustand. Installed dependency **does not** mean integrated functionality.
- Current design inputs: `public/TDSA - Floor Plan v0.3 and 3D Study 01/` (PDF, SVG, PNG, Blender, GLB and preview).
- Legacy prototype retained in `_/PSU VR - Demo/` (Vite, Three.js, Express, Socket.IO, navigation and avatar implementation). **Reference only**, not current Next.js runtime.
- Existing root `AGENTS.md` contains Next.js-generated agent guidance; preserve that guidance.

## Not yet implemented in current app (per README and repo inspection)
3D scene loading, building-system interactions, deterministic fault simulation, LMS, enrolments, authentication, assessment persistence, multiplayer and production integration.

## Risks and follow-ups
- The README reports a successful production build, but this documentation-only change does not rerun the build.
- Review third-party licensing of legacy assets, fonts, music, textures and source before reuse.
- Large GLB/Blender files warrant asset size/performance and Git LFS strategy.
- Do not copy legacy server code into Next.js without examining server/runtime deployment constraints.
- Verify detector positions and scenario fidelity against approved training material and qualified subject-matter experts.
