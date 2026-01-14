# Environment files

## Files
- `.env` is the primary source of secrets for the repository.
- `.env.local` contains machine-specific overrides.
- `.env.development` contains shared defaults for local development.

## Required variables
- `NGINX_PORT` — port for edge proxy (default: `41000`).
- `API_PORT` — port for API service (default: `41001`).
- `WEB_PORT` — port for web service (default: `41002`).
- `DB_HOST` — PostgreSQL host (default: `localhost`).
- `DB_PORT` — PostgreSQL port (default: `5432`).
- `DB_NAME` — PostgreSQL database name (default: `running_club`).
- `DB_USER` — PostgreSQL user (default: `user`).
- `DB_PASSWORD` — PostgreSQL password (default: `password`).

## Load order
Highest priority wins when the same key exists:
1. `.env.local`
2. `.env.development`
3. `.env`

## Notes
- Do not commit real secrets to VCS.
- Add new variables to all three files (or document why not).
- Docker Compose reads `.env` by default (use `--env-file` for `.env.local`).
- `DATABASE_URL` is derived from `DB_*` variables if not provided.
- Docker DB uses `POSTGRES_DB/USER/PASSWORD` from `DB_NAME/DB_USER/DB_PASSWORD`.
