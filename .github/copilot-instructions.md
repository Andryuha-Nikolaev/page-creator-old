# Project Guidelines

## Build and Test

- This repository is a monorepo with two apps in `source-code/`:
  - `source-code/backend` (NestJS + Prisma, package manager: npm)
  - `source-code/frontend` (Next.js App Router, package manager: pnpm)
- Run commands in the correct app directory, not in repository root.
- Backend common commands:
  - `npm install`
  - `npm run start:dev`
  - `npm run build` (runs Prisma generate + db push before build)
  - `npm run test`, `npm run test:e2e`, `npm run lint`
- Frontend common commands:
  - `pnpm install`
  - `pnpm dev`
  - `pnpm build`, `pnpm start`
  - `pnpm lint` (`lint:types` + `lint:code` + `lint:arch`)
  - `pnpm openapi-ts` (requires backend docs endpoint)

## Architecture

- Keep backend and frontend concerns isolated. Do not couple UI logic into backend modules and do not duplicate backend auth logic in frontend.
- Backend module boundaries:
  - `src/auth` for authentication (JWT, cookies, guards, strategies)
  - `src/user` for user read/update flows
  - `src/admin` for AdminJS setup
  - `src/common` for shared constants, decorators, pipes, utils
- Frontend follows Feature-Sliced Design layers:
  - `src/app` (routing/layout/providers)
  - `src/views` (page-level compositions)
  - `src/features` (feature logic)
  - `src/entities` (domain entities)
  - `src/shared` (cross-cutting API/config/lib/ui)
- Respect public API entry points (`index.ts`, `index.server.ts`, `index.actions.ts`) for entities/features.

## Conventions

- Prefer minimal, focused changes in the touched area; avoid unrelated refactors.
- Follow existing formatting/linting setup instead of introducing new style rules.
- Backend conventions:
  - Use DTOs + validation pipes for request validation.
  - Keep auth constants/token cookie names in `src/common/constants/auth.constants.ts`.
  - Use Prisma through `PrismaService`; keep database access in services.
- Frontend conventions:
  - Use path aliases (`$shared`, `$entities`, `$features`, `$pages`) rather than deep relative imports.
  - Keep server-only logic in `*.server.ts` exports and server actions in `*.actions.ts`.
  - Keep API access through `src/shared/api` wrappers/codegen, not ad-hoc fetch logic.

## Environment Notes

- The project recommends Proto for consistent Node/pnpm versions.
- Backend requires environment setup (at least `DATABASE_URL`, `JWT_SECRET`, `PORT`) before running.
- Frontend OpenAPI generation expects backend docs YAML at `http://localhost:4200/api/docs-yaml`.
