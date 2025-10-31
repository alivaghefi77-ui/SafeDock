## SafeDock – Secure Dockerized Microservice Template

Build a small but mighty backend you can confidently show to recruiters and clients.

### Why SafeDock?
- **Security-first** defaults (helmet, CORS allow-list, rate limiting)
- **DevSecOps ready**: Docker, CI, tests, logging, env validation
- **Human-friendly**: clear routes, readable code, one-command run

### Features
- Helmet, CORS (allow-list), and rate limiting
- Centralized error handling and structured JSON responses
- Modular routes: `health`, `metrics`, `auth`
- Winston logger with timestamps and log levels
- Dockerfile (non-root), Docker Compose, and CI pipeline
- Jest + Supertest tests

### Quick Start (Docker Compose)

1. Copy `.env.example` to `.env` and adjust values.
2. Run:

```bash
docker compose up --build
```

Service starts on `http://localhost:8080`.

### Endpoints
- `GET /health` → `{ status: "ok", uptime, timestamp }`
- `GET /metrics` → `{ memory, cpu, requestCount }`
- `POST /auth/login` → `{ token }` (body: `{ username, password }`)
- `GET /auth/verify` → `{ user }` (Authorization: `Bearer <token>`)

Examples:
```bash
curl -s http://localhost:8080/ | jq
curl -s http://localhost:8080/health | jq
curl -s http://localhost:8080/metrics | jq
TOKEN=$(curl -s -H 'Content-Type: application/json' -d '{"username":"testuser","password":"secret"}' http://localhost:8080/auth/login | jq -r .token)
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/auth/verify | jq
```

### Security Notes
- Runs as non-root `node` user
- Minimal surface area, secure headers via Helmet
- Strict CORS allow-list from `ALLOWED_ORIGIN`
- Rate limiter default: 100 req/min

### Testing
Run locally (requires Node 18+):

```bash
npm ci
npm test
```

Run in Docker (CI-like):

```bash
docker build -t safedock .
docker run --rm -e JWT_SECRET=test_secret -e ALLOWED_ORIGIN=http://localhost:3000 safedock npm test
```

### Testing Guide (Postman + Docker)

1) Manual testing with Postman
- GET http://localhost:8080/health
  - Expect 200 and JSON with `status`, `uptime`, `timestamp`.
- GET http://localhost:8080/metrics
  - Expect 200 and JSON with `memory`, `cpu`, `requestCount`.
- POST http://localhost:8080/auth/login
  - Headers: `Content-Type: application/json`
  - Body (raw JSON): `{ "username": "testuser", "password": "secret" }`
  - Expect 200 and `{ token: "<jwt>" }`.
- GET http://localhost:8080/auth/verify
  - Headers: `Authorization: Bearer <jwt from login>`
  - Expect 200 and `{ user: { username: "testuser" } }`.

2) Quick cURL equivalents
```bash
curl -s http://localhost:8080/health | jq
curl -s http://localhost:8080/metrics | jq
TOKEN=$(curl -s -H 'Content-Type: application/json' \
  -d '{"username":"testuser","password":"secret"}' http://localhost:8080/auth/login | jq -r .token)
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/auth/verify | jq
```

3) Run app in Docker and test
```bash
docker compose up -d --build
curl -s http://localhost:8080/health | jq
```
To view logs:
```bash
docker logs -f safedock
```

### Environment
| Variable        | Required | Default                 | Notes                               |
|-----------------|----------|-------------------------|--------------------------------------|
| `PORT`          | no       | `8080`                  | HTTP port                            |
| `JWT_SECRET`    | yes      | —                       | Used to sign/verify JWTs             |
| `ALLOWED_ORIGIN`| no       | `http://localhost:3000` | Comma-separated allow-list for CORS  |
| `LOG_LEVEL`     | no       | `info`                  | winston log level                    |
| `LOG_TO_FILE`   | no       | `false`                 | if `true`, also logs to `LOG_FILE_PATH` |
| `LOG_FILE_PATH` | no       | `./logs/app.log`        | path inside container/host           |

### Architecture
- `src/app.js` wires middleware and routes
- `src/index.js` boots HTTP server
- `src/middleware/*` security and error handling
- `src/routes/*` functional endpoints
- `src/config/env.js` environment validation
- `src/utils/logger.js` logger configuration

### Security Posture
- Keep `JWT_SECRET` safe and rotated
- Consider multi-stage Docker builds to exclude dev deps in prod
- Run with read-only filesystem for extra hardening if possible
 - Non-root container user (`node`) and minimal port exposure

### CI/CD
GitHub Actions workflow builds the Docker image, runs tests inside the container, and optionally lints the code on each push/PR to `main`.

### Troubleshooting
- 404 on `/`: now returns a friendly JSON with service info. If you still see `{ "error": true, "message": "Not Found" }`, rebuild/restart the app.
- `docker: command not found`: install Docker Desktop (`brew install --cask docker`) and run `open -a Docker`.
- Port conflicts: try `PORT=8081` and update your compose mapping (`8081:8081`).


