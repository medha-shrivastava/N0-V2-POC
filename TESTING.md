# Testing Guide

## 1) Setup
1. Open terminal in project root: `c:\Users\medha\Downloads\Lovable-Clone`
2. Install dependencies:
```bash
pnpm install
```

## 2) Run Locally
1. Start dev server:
```bash
pnpm dev
```
2. Open:
- Home: `http://localhost:3000/` (or `/home`)
- Editor: `http://localhost:3000/projects/3e6ba108-9c87-4c6d-9260-b4098ba7b9a2/editor`

## 3) Home Screen Checklist
- Sidebar collapses/expands correctly.
- Collapsed width is icon-only style.
- Heading text changes:
  - Empty prompt: `Time to ship, Samlee`
  - Non-empty prompt: `Let's create, Samlee`
- Prompt textarea auto-resizes while typing.
- Send button activates only when input has text.
- Gradient remains full-screen while scrolling.

## 4) Editor Screen Checklist
- Left chat panel scrolls independently.
- Chat input bar stays fixed at bottom of left panel.
- Right panel starts in loading mode.
- Loading dots/cards rotate every ~2 seconds.
- After ~8 seconds, preview switches to iframe.

## 5) Build Validation
1. Production build:
```bash
pnpm build
```
2. Start production server:
```bash
pnpm start
```
3. Re-check both routes in browser.

## 6) Lint/Type Safety
```bash
pnpm lint
```
- Fix any reported issues before merge.

## 7) Regression Smoke (After Changes)
- `/` renders without runtime errors.
- `/projects/[id]/editor` renders without runtime errors.
- Route constants are used from `lib/constants/app-routes.ts`.
- UI strings are sourced from `lib/messages/`.
- No API calls were introduced unintentionally.

