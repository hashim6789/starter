# AGENTS.md

## Commands

Run npm commands from `server/`; `dotenv` loads `.env` relative to the current directory. Run Docker Compose commands from the repository root (parent of `server/`).

- `npm run dev` — `tsx watch src/main.ts`
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — `tsc` into `dist/`
- `npm start` — `node dist/main.js` (run `npm run build` first)
- No lint, formatter, or tests are configured; `npm test` intentionally exits 1.

## Docker

- `docker compose config` validates root `compose.yaml`; `docker compose build`; `docker compose up -d`; `docker compose down`.
- Compose build context is `./server` and `env_file` is `./server/.env`.
- `.env` is excluded from the image and loaded at runtime via `env_file`; `environment` overrides it with `NODE_ENV=production`, `PORT=3001`, and `DOMAIN=localhost`.
- The app listens on `3001` and Compose maps host `3001:3001`.
- Compose runs a `mongo:8` service named `mongo` with a persistent `mongo-data` volume; `app` waits for its healthcheck and overrides `DATABASE_URL` to `mongodb://mongo:27017/myapp`.
- `npm run dev` still uses `.env` (`mongodb://localhost:27017/myapp`); use a local mongod or the Compose-published `27017` port.

## Architecture and quirks

- Entrypoint flow: `src/main.ts` → `src/settings/db.ts` (await connection) → `src/settings/app.ts` → `src/settings/appRoutes.ts`; HTTP routes mount under `/api` via `appRoutes`.
- Mongoose connection closes on `SIGINT`/`SIGTERM`; `GET /api/health` returns 200 with `db: ok` only when connected, otherwise 503.
- The package is ESM and `tsconfig.json` uses `module: nodenext`; relative TypeScript imports use `.js` extensions (for example `./settings/app.js`). Keep this convention.
- `src/settings/envConfigs.ts` calls `dotenv.config()` at import time and validates eagerly: missing/invalid `PORT`, `NODE_ENV`, or `DATABASE_URL` throws before `app.listen()`.
- `env` values are typed and already defaulted: `PORT` is a validated number, `NODE_ENV` is a union, `DATABASE_URL` must be a `mongodb:`/`mongodb+srv:` URL with a database name, and `DOMAIN` defaults to `localhost`; do not add `||` fallbacks in `src/main.ts`.
- `tsconfig.json` enables `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`; verify edits with `npm run typecheck`.
