# AGENTS.md

Monorepo for the Jagadish Jewellers catalogue website. Two apps:

- `Jagadish Jewelery frontend/` — React 19 + Vite 6 SPA (primary working area)
- `jagadish-jewellers-backend/` — Spring Boot (Java/Maven) REST API, port 8080, Supabase Postgres

The API contract lives in `jagadish-jewellers-backend/API_ENDPOINTS.md` and is authoritative for both sides.

## Frontend — commands

All from `Jagadish Jewelery frontend/`:

- `npm run dev` — **NOT plain vite**. Runs `tsx server.ts`: an Express server on port **3000** that serves the SPA through Vite middleware AND exposes an in-memory mock REST API at `/api/v1`. All mock data resets on restart.
- `npm run lint` — `tsc --noEmit` (typecheck only; there is no ESLint). **There is no test framework** — lint + build are the only verification.
- `npm run build` — `vite build` + esbuild bundles `server.ts` into `dist/server.cjs`; `npm run start` runs that output for production.
- `npm run clean` uses Unix `rm -rf` — fails on Windows PowerShell; use `Remove-Item -Recurse dist, server.js`.
- Both `package-lock.json` and `bun.lock` exist; scripts and README assume npm.

## Frontend — gotchas

- `src/lib/axios.ts` defaults `VITE_API_BASE_URL` to `http://localhost:8080/api/v1` (the real Spring backend). The mock dev API runs on 3000, so to exercise it create `.env.local` with `VITE_API_BASE_URL=http://localhost:3000/api/v1` (`.env*` is gitignored; only `.env.example` is tracked).
- The axios response interceptor auto-unwraps the `{success, message, data}` wrapper, so callers receive `data` directly. Do not unwrap again.
- Auth state is in localStorage keys `jj_access_token`, `jj_refresh_token`, `jj_user`; the `jj_auth_expired` window event triggers session reset. Mock login accepts `admin@example.com`, `admin@jagadishjewellers.com`, or `catalogue@jagadishjewellers.com` with password `secret123`, `admin123`, or `yourPassword`.
- Path alias `@/` maps to the frontend project root (in both `vite.config.ts` and `tsconfig.json`).
- Tailwind v4 via the `@tailwindcss/vite` plugin; there is no `tailwind.config` file.
- There are **two** `ProtectedRoute` components: `src/components/common/ProtectedRoute.tsx` (used by `App.tsx`) and `src/components/layout/ProtectedRoute.tsx` (adds `allowedRoles` support). Edit the one actually in use.
- Shared enums: `Purity` (`K24|K22|K18|K14|SILVER_999|SILVER_925`), `MetalType` (`GOLD|SILVER|PLATINUM|DIAMOND`), `MakingChargeType` (`PERCENTAGE|FIXED`), roles `SUPER_ADMIN|CATALOGUE_MANAGER|VIEWER`.

## Backend

- Run from `jagadish-jewellers-backend/`: `./mvnw spring-boot:run` (or `.\mvnw.cmd` on Windows); tests via `./mvnw test`.
- `src/main/resources/application.properties` contains committed Supabase Postgres credentials — do not rotate, log, or add new secrets to it.
