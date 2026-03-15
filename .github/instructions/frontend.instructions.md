---
description: 'Use when editing Next.js frontend code in source-code/frontend, including app router, FSD layers, entities/features/shared boundaries, and API integration.'
name: 'Frontend (Next.js + FSD)'
applyTo: 'source-code/frontend/**'
---

# Frontend Guidelines

## Scope

- Apply these rules only to frontend files under `source-code/frontend`.
- Keep frontend concerns isolated from backend implementation details.

## Build and Run

- Execute frontend commands from `source-code/frontend` only.
- Use `pnpm` for frontend package management.
- Preferred validation commands after changes:
  - `pnpm lint`
  - `pnpm build` for routing/config/build-impacting changes

## FSD Architecture

- Respect Feature-Sliced layers:
  - `src/app` for routing/layout/providers
  - `src/views` for page-level compositions
  - `src/features` for feature logic
  - `src/entities` for domain entities
  - `src/shared` for cross-cutting API/config/lib/ui
- Use public API entry points (`index.ts`, `index.server.ts`, `index.actions.ts`) for entities/features.
- Keep server-only logic in `*.server.ts` and server actions in `*.actions.ts`.

## Conventions

- Prefer path aliases (`$shared`, `$entities`, `$features`, `$pages`) over deep relative imports.
- Route API access through `src/shared/api` wrappers/codegen, not ad-hoc `fetch` logic.
- Keep changes minimal and localized; avoid unrelated refactors.
- Follow existing Next.js + ESLint/Steiger conventions in touched files.

## Environment and Pitfalls

- OpenAPI generation requires backend docs endpoint at `http://localhost:4200/api/docs-yaml`.
- Project recommends Proto-managed toolchain consistency for Node/pnpm.
