#!/bin/bash
# Nightly PostgreSQL backup (spec docs-hub/specs/dockerization.md, rule 11).
# Writes compressed custom-format dumps to /backups and deletes dumps older than BACKUP_RETENTION_DAYS.
# Usage: backup.sh            -> run forever, one backup per day at BACKUP_HOUR (UTC)
#        backup.sh --once     -> run a single backup now (restore drills, manual backups)
# Connection settings come from PGHOST, PGUSER, PGPASSWORD, PGDATABASE.
set -euo pipefail

BACKUP_DIR="/backups"
: "${BACKUP_HOUR:?BACKUP_HOUR is required}"
: "${BACKUP_RETENTION_DAYS:?BACKUP_RETENTION_DAYS is required}"

log() {
  printf '{"time":"%s","level":"%s","service":"db-backup","message":"%s"}\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$1" "$2"
}

run_backup() {
  local timestamp file
  timestamp="$(date -u +%Y%m%dT%H%M%SZ)"
  file="${BACKUP_DIR}/${PGDATABASE}-${timestamp}.dump"
  if pg_dump --format=custom --file="${file}.partial"; then
    mv "${file}.partial" "${file}"
    log info "backup written ${file##*/}"
  else
    rm -f "${file}.partial"
    log error "backup failed"
    return 1
  fi
  find "${BACKUP_DIR}" -name "${PGDATABASE}-*.dump" -mtime +"${BACKUP_RETENTION_DAYS}" -delete
}

if [ "${1:-}" = "--once" ]; then
  run_backup
  exit $?
fi

log info "scheduler started (daily at ${BACKUP_HOUR}:00 UTC, keep ${BACKUP_RETENTION_DAYS} days)"
while true; do
  now="$(date -u +%s)"
  next="$(date -u -d "today ${BACKUP_HOUR}:00" +%s)"
  if [ "${next}" -le "${now}" ]; then
    next="$(date -u -d "tomorrow ${BACKUP_HOUR}:00" +%s)"
  fi
  sleep $(( next - now ))
  run_backup || true
done
