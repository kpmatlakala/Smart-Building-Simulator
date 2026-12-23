# Smart Building Simulator

A new Next.js foundation for a 3D smart-building simulator. The repository
preserves the earlier PSU VR prototype for reference while the new application
is developed from the supplied TDSA floor plan and 3D study.

## Current status

The root application is a Next.js App Router project with a branded starter
page. The production build passes. Three.js rendering, building interaction,
simulation behavior, and multiplayer features have not yet been migrated or
implemented in the new application.

The previous Vite/Three.js/Express/Socket.IO application and its original
assets are preserved under [`_/PSU VR - Demo/`](./_/PSU%20VR%20-%20Demo/).
Use that implementation as a behavioral and technical reference; it is not
part of the root Next.js app's runtime.

## Technology

- Next.js 16 App Router and React 19
- TypeScript and Tailwind CSS 4
- Three.js for planned 3D rendering
- Socket.IO for planned real-time communication
- GSAP for planned animation
- NippleJS for planned touch controls
- Zustand for shared client state if needed
- Blender source files and GLB exports for 3D assets

## Building design inputs

The current floor plan and 3D study are in
[`public/TDSA - Floor Plan v0.3 and 3D Study 01/`](./public/TDSA%20-%20Floor%20Plan%20v0.3%20and%203D%20Study%2001/).
The directory includes the floor plan as PDF, SVG, and PNG, the Blender source,
a GLB export, and preview images. These are design inputs; the GLB has not yet
been integrated into the Next.js page.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run build
```

## Repository layout

```text
src/app/                         Next.js application
public/                          Public assets and current design inputs
_/PSU VR - Demo/                 Preserved Vite/Three.js prototype
_/TDSA - Floor Plan v0.3.zip     Original design-input archive
notes                            Initial technology and workflow notes
```

## Work completed so far

- Created a separate Next.js application and moved it to the repository root.
- Added TypeScript, App Router, Tailwind CSS, lint, build, and start scripts.
- Added Three.js, Socket.IO, GSAP, NippleJS, and Zustand dependencies for the
  planned migration.
- Replaced the default starter page with Smart Building Simulator branding and
  updated page metadata.
- Preserved the original PSU VR Vite application and its assets under `_`.
- Added the TDSA floor plan and 3D study files as the initial building-design
  reference.
- Verified that `npm run build` succeeds.

## Suggested next steps

1. Review the floor plan and agree on the simulator's first building scenario.
2. Load the GLB in a client-only Three.js component and validate scale,
   orientation, materials, and camera controls.
3. Define the first simulation features and their observable outcomes.
4. Add building systems and controls incrementally, then decide which features
   need persistence or multiplayer.
5. Add focused tests and runtime checks as behaviors are implemented.
