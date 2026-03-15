---
description: 'Use when editing NestJS backend code in source-code/backend, including auth, user, admin, Prisma, DTO validation, and API endpoints.'
name: 'Backend (NestJS + Prisma)'
applyTo: 'source-code/backend/**'
---

# Backend Guidelines

## Scope

- Apply these rules only to backend files under `source-code/backend`.
- Keep backend concerns isolated from frontend/UI concerns.

## Build and Run

- Execute backend commands from `source-code/backend` only.
- Use `npm` for backend package management.
- Preferred validation commands after changes:
  - `npm run lint`
  - `npm run test` (and `npm run test:e2e` for endpoint/auth flow changes)
  - `npm run build` when build/runtime contracts change

## Architecture Boundaries

- Keep module responsibilities strict:
  - `src/auth`: authentication, JWT, cookies, guards, strategies
  - `src/user`: user read/update flows
  - `src/admin`: AdminJS wiring
  - `src/common`: shared constants/decorators/pipes/utils
- Use `PrismaService` for DB access; keep direct database calls in services.
- Keep request validation in DTOs + validation pipes.

## Conventions

- Keep token/cookie naming and expirations in `src/common/constants/auth.constants.ts`.
- Avoid duplicating auth rules outside `auth` module.
- Make minimal, focused changes; avoid unrelated refactors.
- Follow existing NestJS + ESLint style already used in touched files.

## Environment and Pitfalls

- Backend requires env setup (`DATABASE_URL`, `JWT_SECRET`, `PORT`) before running.
- `npm run build` includes Prisma generate + db push; avoid running from repository root.
