# AGENTS.md - Saboteur Engineering Discipline

## Purpose

This file defines coding boundaries for Phase 1 and prevents scope drift while building the stealth prototype.

## Core Rules

1. No game logic inside React components.
2. All mechanics must live in `/systems`.
3. State must be handled via Zustand only.
4. Components render - systems decide.
5. Keep systems small and composable.
6. No premature optimization.
7. No adding libraries without justification.
8. All new features must extend the stealth loop.

## Architectural Boundaries

- `components/`
  - Allowed: rendering, hooks, wiring props/state to systems
  - Not allowed: implementing gameplay decisions
- `systems/`
  - Allowed: movement, detection, AI logic, sabotage logic
  - Not allowed: JSX rendering concerns
- `store/`
  - Allowed: canonical game state and state transitions
  - Not allowed: mechanics branching or side-effect orchestration

## Naming Conventions

- Components: `PascalCase.tsx` (example: `Transformer.tsx`)
- Systems: `camelCase.ts` files with verb/action intent (example: `detection.ts`)
- Store: `useXStore.ts` hooks
- Keep exported function names explicit (`evaluateDetection`, `applyFirstPersonMovement`)

## Scope Discipline

- Phase 1 only validates the loop:
  `Observe -> Plan -> Move -> Interact -> Hide -> Reset`
- Any change that does not improve loop validation should be deferred.
- Use placeholder meshes and simple primitives unless realism is required to test mechanics.

## Feature Proposal Rules

Before adding a feature, include:

1. Which loop step it improves.
2. Minimal implementation plan (smallest useful slice).
3. Why existing systems cannot cover it.
4. Expected regression risk.

If a feature does not clearly support loop validation, do not implement it.

## Refactor Guidelines

Refactor when:

- A system exceeds a clear single responsibility.
- Repeated mechanics logic appears in 2+ places.
- A mechanic change requires touching unrelated files repeatedly.

Do not refactor for aesthetics alone during Phase 1.

## Regression Creep Prevention

- Keep PRs focused to one mechanic slice.
- Re-run `npm run lint` before commit.
- Keep movement/rendering stable while adding new mechanics.
- Preserve architecture boundaries; reject shortcuts that blend systems and components.

## Phase 1 Avoid List

- Inventory systems
- Multiplayer
- Narrative systems
- UI complexity
- Photoreal assets
- Engine migration planning
