#!/bin/bash

# Wait for API to be ready before running tests
echo "Waiting for API to be ready..."

MAX_ATTEMPTS=30
ATTEMPT=0

while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
  if curl -sS http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "✅ API is ready!"
    break
  fi
  
  ATTEMPT=$((ATTEMPT + 1))
  echo "  Attempt $ATTEMPT/$MAX_ATTEMPTS - API not ready yet, waiting..."
  sleep 2
done

if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
  echo "❌ API did not become ready after $MAX_ATTEMPTS attempts"
  echo "Checking API logs..."
  docker compose logs api --tail=50
  exit 1
fi

echo "Running tests..."
npm run test:e2e
