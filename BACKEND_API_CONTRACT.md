# Backend API Contract (Project + Codegen + Preview)

This contract is the backend reference to replace current mock/hardcoded frontend flows.

## 1) Scope
- Project creation and retrieval
- Chat-driven code generation
- Generation progress/status
- File change metadata
- Preview URL lifecycle
- Optional streaming events for real-time UI

## 2) Base Conventions
- Base URL: `https://api.your-domain.com/v1`
- Auth: `Authorization: Bearer <token>`
- Content-Type: `application/json`
- Timestamps: ISO-8601 UTC
- IDs: UUID strings

## 3) Core Entities

### Project
```json
{
  "id": "3e6ba108-9c87-4c6d-9260-b4098ba7b9a2",
  "name": "Elegant Portfolio",
  "seedPrompt": "Create a modern portfolio...",
  "framework": "nextjs",
  "language": "typescript",
  "chatId": "915e476c-5779-46b8-bb89-07ed806b5d46",
  "previewUrl": "https://preview-alpha.n0.dev/p/abc123",
  "previewStatus": "building",
  "latestGenerationId": "b3770a88-8d2b-4fd1-a33c-5da2d80f7b1f",
  "createdAt": "2026-01-15T10:12:00Z",
  "updatedAt": "2026-01-15T10:15:00Z"
}
```

### ChatMessage
```json
{
  "id": "msg_001",
  "role": "user",
  "content": "Add a contact form",
  "createdAt": "2026-01-15T10:15:10Z"
}
```

### Generation
```json
{
  "id": "b3770a88-8d2b-4fd1-a33c-5da2d80f7b1f",
  "projectId": "3e6ba108-9c87-4c6d-9260-b4098ba7b9a2",
  "status": "running",
  "progress": 42,
  "startedAt": "2026-01-15T10:15:12Z",
  "completedAt": null,
  "error": null
}
```

### FileChange
```json
{
  "path": "src/components/HeroSection.tsx",
  "action": "edited",
  "summary": "Updated heading and CTA layout"
}
```

## 4) Endpoints

## 4.1 Create Project
`POST /projects`

Request:
```json
{
  "name": "Elegant Portfolio",
  "seedPrompt": "Create a modern, clean...",
  "framework": "nextjs",
  "language": "typescript"
}
```

Response `201`:
```json
{
  "project": { "...Project": "..." }
}
```

## 4.2 List Projects
`GET /projects?search=&status=&page=&limit=`

Response `200`:
```json
{
  "items": [{ "...Project": "..." }],
  "page": 1,
  "limit": 20,
  "total": 87
}
```

## 4.3 Get Project
`GET /projects/{projectId}`

Response `200`:
```json
{
  "project": { "...Project": "..." }
}
```

## 4.4 Get Chat Feed
`GET /projects/{projectId}/chat`

Response `200`:
```json
{
  "chatId": "915e476c-5779-46b8-bb89-07ed806b5d46",
  "messages": [{ "...ChatMessage": "..." }]
}
```

## 4.5 Start Generation (Prompt -> Code)
`POST /projects/{projectId}/generations`

Request:
```json
{
  "prompt": "Create the portfolio homepage",
  "mode": "chat",
  "context": {
    "targetFramework": "nextjs",
    "targetLanguage": "typescript"
  }
}
```

Response `202`:
```json
{
  "generation": { "...Generation": "..." }
}
```

## 4.6 Get Generation Status
`GET /projects/{projectId}/generations/{generationId}`

Response `200`:
```json
{
  "generation": { "...Generation": "..." },
  "fileChanges": [{ "...FileChange": "..." }],
  "suggestions": ["Add Project Images", "Add Contact Form", "Add Scroll Animation"]
}
```

## 4.7 Stream Generation Events (recommended)
`GET /projects/{projectId}/generations/{generationId}/events` (SSE)

Event types:
- `generation.started`
- `generation.progress`
- `message.delta`
- `file.edited`
- `preview.building`
- `preview.ready`
- `stream.complete`
- `generation.failed`

Example SSE payload (`preview.ready`):
```json
{
  "type": "preview.ready",
  "projectId": "3e6ba108-9c87-4c6d-9260-b4098ba7b9a2",
  "generationId": "b3770a88-8d2b-4fd1-a33c-5da2d80f7b1f",
  "previewUrl": "https://preview-alpha.n0.dev/p/abc123",
  "timestamp": "2026-01-15T10:16:20Z"
}
```

Required completion payload (`stream.complete`):
```json
{
  "type": "stream.complete",
  "projectId": "3e6ba108-9c87-4c6d-9260-b4098ba7b9a2",
  "generationId": "b3770a88-8d2b-4fd1-a33c-5da2d80f7b1f",
  "status": "completed",
  "previewStatus": "ready",
  "previewUrl": "https://preview-alpha.n0.dev/p/abc123",
  "timestamp": "2026-01-15T10:16:30Z"
}
```

Notes:
- `previewUrl` in `stream.complete` is the primary FE handoff to switch iframe source immediately.
- Keep `GET /projects/{projectId}/preview` as fallback for reconnect/refresh/recovery flows.

## 4.8 Get Preview State
`GET /projects/{projectId}/preview`

Response `200`:
```json
{
  "status": "ready",
  "previewUrl": "https://preview-alpha.n0.dev/p/abc123",
  "lastBuiltAt": "2026-01-15T10:16:20Z"
}
```

## 5) Status Enums

### Generation status
- `queued`
- `running`
- `completed`
- `failed`
- `cancelled`

### Preview status
- `idle`
- `building`
- `ready`
- `failed`

## 6) Error Contract
Non-2xx response body:
```json
{
  "error": {
    "code": "PREVIEW_BUILD_FAILED",
    "message": "Preview build failed due to dependency error",
    "details": null
  }
}
```

Common codes:
- `VALIDATION_ERROR`
- `PROJECT_NOT_FOUND`
- `GENERATION_NOT_FOUND`
- `PREVIEW_NOT_READY`
- `PREVIEW_BUILD_FAILED`
- `UNAUTHORIZED`
- `RATE_LIMITED`

## 7) Frontend Integration Steps (Current App)

These steps map directly to your current codebase.

### Implementation status (as of FE update)
- Implemented in FE:
  - Editor route uses real `projectId` data loading flow.
  - Prompt triggers `POST /projects/{id}/generations`.
  - SSE stream is consumed from `GET /projects/{id}/generations/{generationId}/events`.
  - Chat panel updates from `message.delta`.
  - Code editor updates from `file.edited` when event includes file content.
  - Preview URL switches from `preview.ready` / `stream.complete`.
  - `GET /projects/{id}/preview` is kept as fallback/recovery source.
- Required from BE for full FE behavior:
  - `file.edited` must include `path` and file content payload (`content` recommended).
  - `stream.complete` should always include final `previewUrl` when successful.
  - `generation.failed` should include human-readable `error`.

## 7.1 Replace hardcoded project in editor route
Current file:
- `app/(platform)/projects/[projectId]/editor/page.tsx`

Do:
1. Read `params.projectId`.
2. Call `projectsApi.getById(projectId)` from server component.
3. Call `projectsApi.getChat(projectId)` for message feed.
4. Pass returned project + chat to `EditorScreen`.

## 7.2 Replace mock chat feed
Current file:
- `lib/mock/chat-feed.ts`

Do:
1. Keep for fallback/dev only.
2. Primary source should be `GET /projects/{id}/chat`.
3. Map backend roles/content to existing `ChatFeedItem` shape (or migrate shape directly).

## 7.3 Replace loading carousel timeout with API status
Current file:
- `features/projects/components/editor/EditorPreviewPanel.tsx`

Do:
1. Remove fixed `setTimeout(8000)` as source of truth. ✅ Implemented
2. Poll `GET /projects/{id}/preview` or subscribe to SSE events.
3. Keep carousel only while `preview.status !== "ready"`.
4. On `ready`, set iframe `src` to backend `previewUrl`.

## 7.4 Dynamic preview URL in iframe
Current code currently falls back to `/preview-mock.html`.

Do:
1. Use `project.previewUrl` from API as primary iframe source.
2. Use `/preview-mock.html` only if:
   - local dev mode
   - preview status not ready and no live URL yet

Suggested behavior:
- `building`: show carousel + status text
- `ready`: show iframe with `previewUrl`
- `failed`: show retry UI + error message

## 7.5 Wire prompt submit to generation start
Current home submit navigates with query prompt.

Do:
1. In editor screen when prompt exists:
   - call `POST /projects/{id}/generations` ✅ Implemented
2. Store `generationId`.
3. Start status polling/SSE. ✅ SSE implemented
4. Append assistant messages + file edits as events arrive. ✅ Implemented

## 7.5.1 SSE integration for Code Editor (required for code mode)
When editor is in `code` mode, FE must update open files from SSE instead of waiting for preview-only completion.

Minimum FE state to maintain:
```ts
type EditorGenerationState = {
  generationId: string | null;
  generationStatus: "idle" | "queued" | "running" | "completed" | "failed";
  previewStatus: "idle" | "building" | "ready" | "failed";
  previewUrl: string;
  progress: number;
  activeFilePath: string | null;
  files: Record<string, { content: string; language: string; updatedAt?: string }>;
  fileOrder: string[];
  fileChanges: Array<{ path: string; action: string; summary?: string }>;
  assistantStreamText: string;
  error: string | null;
};
```

Recommended event payload extensions for code streaming:
- `file.edited`: include `path`, `action`, `summary`, and `content` (full file content, required for Monaco live update)
- optional `file.delta`: include `path` + `patch`/`delta` if backend streams incremental edits
- `stream.complete`: include final `previewUrl` and completion `status`

FE mapping rules:
1. `generation.started`
   - set `generationStatus="running"`, clear prior `error`
2. `generation.progress`
   - update numeric `progress` and status
3. `message.delta`
   - append to assistant stream/chat transcript
4. `file.edited`
   - append to `fileChanges`
   - if `content` exists: upsert `files[path].content` (current FE supports fallback keys `code` and `fileContent`, but `content` is canonical)
   - if file not present in tree, add path into `fileOrder` for explorer
5. `preview.building`
   - set `previewStatus="building"`
6. `preview.ready`
   - set `previewStatus="ready"`, set `previewUrl`
7. `stream.complete`
   - set `generationStatus="completed"`
   - set final `previewStatus`, `previewUrl`
8. `generation.failed`
   - set `generationStatus="failed"` and user-facing `error`

Reconnect/fallback behavior (important):
1. If SSE disconnects before `stream.complete`, call:
   - `GET /projects/{projectId}/generations/{generationId}`
   - `GET /projects/{projectId}/preview`
2. Use generation status + fileChanges from `GET generation status` to backfill editor UI.
3. Keep SSE as primary; polling is recovery only.

Implementation note:
- Keep Monaco model map keyed by backend path (`src/App.tsx`, etc.) and update models directly when `file.edited.content` arrives.
- Preserve currently active tab/file while applying incoming updates.

## 7.6 Introduce feature API methods
Update:
- `features/projects/api.ts`

Add methods:
- `createProject(input)`
- `list(params)`
- `getById(projectId)`
- `getChat(projectId)`
- `startGeneration(projectId, input)`
- `getGeneration(projectId, generationId)`
- `getPreview(projectId)`
- `streamGenerationEvents(projectId, generationId)` (SSE helper)
- `upsertEditorFileFromStream(event)` (client-side mapper/helper; currently integrated inside `EditorScreen`)
- `reconcileGenerationAfterDisconnect(projectId, generationId)` (fallback sync helper; recommended next extraction)

## 7.7 React Query integration
Update/create hooks:
- `useProject(projectId)`
- `useProjectChat(projectId)`
- `useStartGeneration(projectId)` (mutation)
- `useGenerationStatus(projectId, generationId)` (polling or SSE-backed store)
- `usePreview(projectId)` (polling/SSE)
- `useGenerationStream(projectId, generationId)` (SSE subscription lifecycle)
- `useEditorFiles(projectId)` (Monaco file-model state)

## 7.8 Update constants/messages
Files:
- `lib/constants/api-endpoints.ts`
- `lib/messages/error.messages.ts`

Do:
1. Add endpoint constants for all routes above.
2. Add user-facing error strings for generation/preview failures.

## 7.9 Remove mock-only branches gradually
1. Keep mocks behind flag:
   - `NEXT_PUBLIC_USE_MOCKS=true`
2. Default to real API in non-local environments.
3. Delete mock-only code once backend is stable.

## 8) Recommended Delivery Sequence
1. `GET /projects/{id}` + dynamic iframe URL
2. `GET /projects/{id}/chat`
3. `POST /generations` + `GET /generation status`
4. `GET /preview` readiness integration
5. SSE for real-time updates (chat + preview)
6. SSE-to-editor file content mapping in code mode
7. Remove mock flows

## 9) Acceptance Criteria
- Editor route renders using real `projectId`.
- Prompt starts generation via API.
- Preview iframe uses backend URL when ready.
- Loading state driven by backend status, not hardcoded timer.
- Chat feed/file edits/suggestions come from backend events/data.
- Code editor updates file list/content from SSE events during generation (without page refresh).
- On SSE disconnect, FE recovers using generation + preview fallback endpoints.

### BE verification checklist (handoff)
1. `POST /projects/{id}/generations` returns `generation.id`.
2. SSE emits contract events with valid JSON and stable `type`.
3. `file.edited` includes:
   - `path` (string)
   - `action` (string)
   - `content` (string, full latest file content)
4. `preview.ready` and/or `stream.complete` includes `previewUrl`.
5. `generation.failed` includes `error`.
6. `GET /projects/{id}/preview` remains consistent with stream completion state.
