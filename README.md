# collabspace-web

React + TypeScript + Vite frontend for CollabSpace.

This is initial project scaffolding — no business features are
implemented yet. See the root-level `README.md` (one directory up) for
full setup instructions covering both this repo and the backend.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Structure

Folder-by-folder rationale is documented in full in the
**Folder Structure Guide** (`CollabSpace_Folder_Structure_v1.0.docx`).
Summary:

- `src/api/` — the only layer that calls axios directly
- `src/hooks/` — TanStack Query hooks wrapping `api/`
- `src/components/` — `ui/` (primitives), `layout/` (app shell), one
  folder per feature
- `src/pages/` — route-level components, one folder per feature
- `src/store/` — Zustand global state
- `src/routes/` — route definitions and auth guards (not yet wired —
  no pages exist yet to route to)

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server at `localhost:5173`, proxies `/api` to `localhost:4000` |
| `npm run build` | Type-check + production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (writes) |
| `npm test` | Vitest |
