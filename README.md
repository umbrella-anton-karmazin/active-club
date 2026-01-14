# Running Club

Monorepo: Nest.js API + React (Vite) web app.

## Requirements
- Node.js 22+
- npm 10+
- Docker (optional)

## Install
```bash
npm install
```

## Environment
See `docs/ENV.md` for required variables and notes.

## Linting and typecheck
```bash
npm run lint
npm run format
npm run typecheck
```

## Development (without Docker)
```bash
npm run prisma:generate -w @running-club/api
npm run start:dev -w @running-club/api
npm run dev -w @running-club/web
```

## Docker (edge proxy)
```bash
docker compose -f docker/compose.yaml --env-file .env up --build
```

Services:
- Edge proxy: http://localhost:41000
- API: http://localhost:41001
- Web: http://localhost:41002

## Local PostgreSQL in Docker (without Compose)
```bash
docker run --name running-club-db -p 5432:5432 \
  -e POSTGRES_DB=running_club \
  -e POSTGRES_USER=user \
  -e POSTGRES_PASSWORD=password \
  -v running_club_db:/var/lib/postgresql/data \
  -d postgres:16-alpine
```
