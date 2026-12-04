#!/bin/bash
# Runs once, when the Postgres data volume is first initialized (docker-entrypoint-initdb.d).
# POSTGRES_DB (the dev database) is created by the image; this adds the test database.
set -euo pipefail

if [ -n "${POSTGRES_TEST_DB:-}" ]; then
  echo "Creating test database ${POSTGRES_TEST_DB}"
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
    -c "CREATE DATABASE \"${POSTGRES_TEST_DB}\" OWNER \"${POSTGRES_USER}\";"
fi
