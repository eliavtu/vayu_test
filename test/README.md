# E2E Tests

## Quick Start

```bash
# Make sure Docker is running, then:
npm run test:e2e:safe
```

This will automatically wait for the API to be ready before running tests.

## Manual Steps

If you prefer to run tests manually:

1. **Start Docker containers:**
   ```bash
   docker compose up -d
   ```

2. **Wait for API to be ready (IMPORTANT!):**
   ```bash
   # Wait 10-15 seconds for MySQL to initialize and API to connect
   sleep 15
   
   # Or check manually:
   curl http://localhost:3000/api/health
   # Should return: {"status":"ok"}
   ```

3. **Run tests:**
   ```bash
   npm run test:e2e
   ```

## Full Reset + Test

```bash
# Reset database and run tests (with auto-wait):
docker compose down -v && docker compose up --build -d && npm run test:e2e:safe
```

## Test Files

- `test/health.e2e-spec.ts` - Health endpoint tests
- `test/users.e2e-spec.ts` - Users endpoints tests (GET, PATCH statuses)
- `test/groups.e2e-spec.ts` - Groups endpoints tests (GET)
- `test/users-groups.e2e-spec.ts` - User-Group relationship tests (DELETE)

## Troubleshooting

If tests fail:
1. Check if API is running: `docker compose ps`
2. Check API logs: `docker compose logs api --tail=50`
3. Check if API is responding: `curl http://localhost:3000/api/health`
4. Reset everything: `docker compose down -v && docker compose up --build -d`