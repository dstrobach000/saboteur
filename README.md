# Saboteur - Stealth Playground Prototype

## Project Vision

Saboteur is a browser-based stealth sandbox focused on validating a tight mechanical loop before any content expansion. This codebase prioritizes clarity, fast iteration, and playable prototypes over visual complexity.

## Phase 1 Goal

Build a minimal playable 3D prototype that proves movement and spatial stealth readability.

Phase 1 target:

- Render a simple 3D scene
- Move in first-person
- Interact with placeholder stealth entities
- Validate the stealth loop viability

## Stealth Loop Definition

Phase 1 stealth loop:
`Observe -> Plan -> Move -> Interact -> Hide -> Reset`

The prototype exists only to validate this loop.

## Stack Overview

- Next.js (App Router)
- TypeScript (strict mode)
- React Three Fiber
- `@react-three/drei`
- Zustand
- `cannon-es` (installed for upcoming physics work)
- ESLint + Prettier

## Folder Structure

- `app/`: Next.js app entry (`layout.tsx`, `page.tsx`)
- `components/`: Rendering and scene composition only
- `systems/`: Mechanics and game logic functions
- `store/`: Global state via Zustand
- `public/assets/`: Placeholder/static assets

Architecture boundary:

- Components render
- Systems decide
- Store tracks state

## Development Commands

- `npm run dev`: Start local dev server
- `npm run build`: Production build
- `npm run start`: Run production server
- `npm run lint`: Lint code
- `npm run format`: Apply Prettier formatting
- `npm run format:check`: Validate formatting

## Design Philosophy

- Keep it playable within 2 weeks
- Prefer simple geometry and placeholder meshes
- Prefer clarity over realism
- Build mechanics first, graphics second
- Avoid feature explosion

## Explicitly Out of Scope

- Inventory systems
- Multiplayer
- Narrative systems
- UI complexity
- Photoreal assets
- Engine migration planning

## Next Milestone Roadmap (6 Weeks)

Week 1:

- Movement
- Scene setup

Week 2:

- Basic guard patrol

Week 3:

- Detection cone

Week 4:

- Sabotage interaction

Week 5:

- Alert state

Week 6:

- Polish + feedback loop tuning
