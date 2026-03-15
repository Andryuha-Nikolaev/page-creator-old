---
description: 'Use when changing backend DTO/validation or API endpoints and syncing OpenAPI-generated frontend client/types. Covers backend-frontend contract consistency.'
name: 'API Contract Sync (Backend ↔ Frontend)'
applyTo: 'source-code/backend/**, source-code/frontend/**'
---

# API Contract Sync Guidelines

## When This Applies

- Any change to backend DTOs, validation rules, controller request/response shapes, or endpoint paths.
- Any frontend work that depends on generated API client/types.

## Required Workflow

1. Update backend contract first (`DTO`, controller signatures, validation).
2. Ensure backend docs are available at `http://localhost:4200/api/docs-yaml`.
3. Regenerate frontend OpenAPI client from `source-code/frontend` with `pnpm openapi-ts`.
4. Update frontend call sites to use generated types/API wrappers from `src/shared/api`.
5. Run checks in both apps for touched areas (`npm run lint` in backend, `pnpm lint` in frontend).

## Contract Rules

- Keep API shape authoritative in backend; frontend must consume generated client/types, not duplicated hand-written contracts.
- Do not add ad-hoc `fetch` wrappers when generated client + `src/shared/api` wrappers already cover the endpoint.
- Keep validation behavior explicit in backend DTOs/pipes to avoid silent contract drift.

## Change Safety

- For breaking API changes (renamed fields, status changes, removed endpoints), update frontend usage in the same task.
- If immediate frontend migration is impossible, preserve backward compatibility in backend (transitional fields/handlers) and document the deprecation.
