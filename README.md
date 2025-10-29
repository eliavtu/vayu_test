## VAYU API (NestJS)

### Prerequisites
- Docker and Docker Compose

### Environment
The API reads the following env vars (defaults match `docker-compose.yml`):
- `PORT` (default: 3000)
- `DB_HOST` (default: mysql in Docker, localhost locally)
- `DB_PORT` (default: 3306)
- `DB_USERNAME` (default: user)
- `DB_PASSWORD` (default: password)
- `DB_DATABASE` (default: mydatabase)

### Run with Docker Compose
```bash
docker compose up --build
```

- API: http://localhost:3000/api/health
- phpMyAdmin: http://localhost:8080

### Local Development (without Docker)
```bash
npm install
npm run start:dev
```

Ensure MySQL is running and env vars are set accordingly.


