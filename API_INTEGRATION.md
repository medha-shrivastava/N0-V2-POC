# API Integration Guide (Architecture-Compliant)

This guide explains how to move from mock data to real APIs without breaking the current architecture.

## Core Rules
- Keep route paths in `lib/constants/app-routes.ts`.
- Keep endpoint paths in `lib/constants/api-endpoints.ts`.
- Keep UI/user-facing copy in `lib/messages/`.
- Keep request logic in `lib/http/` and feature `api.ts` files.
- Keep React Query logic in feature hooks (`features/*/hooks`).
- No `any` types.

## Current Flow (Mock)
1. `features/projects/api.ts` returns mock data.
2. `features/projects/hooks/useProjects.ts` wraps `projectsApi.list()` in React Query.
3. UI components consume typed hook data.

## Target Flow (Real API)
1. Add endpoint constants in `lib/constants/api-endpoints.ts`.
2. Define request/response types in `features/<feature>/types.ts`.
3. Use `apiClient` from `lib/http/api.ts` inside `features/<feature>/api.ts`.
4. Validate response shape with Zod schemas in `features/<feature>/schemas/`.
5. Keep caching/refetch in feature hooks.

## Step-by-Step Integration Example (Projects)

### 1) Add endpoint constants
In `lib/constants/api-endpoints.ts`, ensure:
- `API_ENDPOINTS.projects.list`
- `API_ENDPOINTS.projects.byId(projectId)`

### 2) Add DTO + domain mapping
In `features/projects/types.ts`:
- `ProjectDto` (API shape)
- `Project` (UI/domain shape)

Add a mapper in `features/projects/api.ts`:
- `mapProjectDtoToProject(dto: ProjectDto): Project`

### 3) Replace mock implementation
In `features/projects/api.ts`:
- Replace mock arrays with:
  - `const response = await apiClient.get<ProjectDto[]>(API_ENDPOINTS.projects.list)`
  - Parse with Zod
  - Map to domain types

### 4) Keep hooks stable
`features/projects/hooks/useProjects.ts` should not need major changes if the API contract is preserved.

### 5) Error handling pattern
- Normalize API errors in `lib/http/HttpClient.ts`.
- Surface user-safe messages via `lib/messages/error.messages.ts`.
- Avoid exposing raw backend errors in UI.

## HttpClient Guidance
`lib/http/HttpClient.ts` should eventually support:
- Base URL/env config
- Request interceptors:
  - auth header
  - workspace/project context headers
- Response interceptors:
  - error normalization
  - token refresh hooks (if auth is added)

## Suggested Environment Variables
Use `.env.local`:
- `NEXT_PUBLIC_API_BASE_URL=...`
- (Later) auth/session variables as needed

Do not hardcode real URLs in feature files.

## React Query Conventions
- Query keys: `["projects"]`, `["project", id]`
- Mutations invalidate related keys
- Keep stale/cache settings in hooks, not components
- Components should not directly call `apiClient`

## File Ownership by Layer
- `lib/http/*`: transport and cross-cutting concerns
- `lib/constants/*`: centralized paths/endpoints
- `features/*/api.ts`: feature-specific request functions
- `features/*/hooks/*`: query/mutation orchestration
- `features/*/components/*`: rendering only

## PR Checklist for API Integration
- Types added and no `any`
- Zod schema updated for response validation
- API endpoints referenced via constants
- UI messages referenced via `lib/messages`
- Build/lint pass:
  - `pnpm build`
  - `pnpm lint`
- Manual smoke test on affected routes

## Codex Agent/Skill Workflow for Future Integrations
Use this task brief when asking an AI coding agent to integrate a new API:

1. **Scope**
   - Feature: `<feature-name>`
   - Endpoints: `<list>`
   - Routes impacted: `<list>`

2. **Constraints**
   - Follow existing folder architecture.
   - No `any`.
   - All endpoint strings in `lib/constants/api-endpoints.ts`.
   - All UI text in `lib/messages/*`.
   - API logic only in `features/<feature>/api.ts` using `lib/http/api.ts`.
   - Hooks manage React Query behavior.

3. **Deliverables**
   - Updated types/schemas/api/hooks/components wiring
   - No UI regressions
   - Passing `pnpm build` and `pnpm lint`
   - Short migration notes

4. **Validation required**
   - Verify successful and failure responses
   - Verify loading/empty/error states
   - Verify query invalidation behavior

This keeps AI-assisted changes aligned with team architecture and review expectations.

