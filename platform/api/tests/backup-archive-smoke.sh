#!/usr/bin/env bash
set -euo pipefail
umask 077

: "${DATABASE_URL:?DATABASE_URL is required for the isolated CI database test}"
command -v docker >/dev/null
command -v gpg >/dev/null

base_url="${DATABASE_URL%%\?*}"
restore_db="nova_backup_restore_smoke"
restore_url="${base_url%/*}/${restore_db}"
tmpdir="$(mktemp -d)"

# Match the PostgreSQL 16 CI service with PostgreSQL 16 client tools.
pg16() {
  docker run --rm --network host --user "$(id -u):$(id -g)" -v "$tmpdir:/backup" postgres:16 "$@"
}

passphrase_file="$tmpdir/passphrase"
dump_file="$tmpdir/nova.dump"
encrypted_file="$tmpdir/nova.dump.gpg"
decrypted_file="$tmpdir/nova-restored.dump"

cleanup() {
  pg16 dropdb --if-exists --maintenance-db="$base_url" "$restore_db" >/dev/null 2>&1 || true
  rm -rf "$tmpdir"
}
trap cleanup EXIT

printf '%s' 'nova-ci-only-backup-archive-passphrase' > "$passphrase_file"
chmod 600 "$passphrase_file"

pg16 pg_dump --format=custom --no-owner --no-acl --file="/backup/nova.dump" "$base_url"
pg16 pg_restore --list "/backup/nova.dump" > "$tmpdir/plain.list"
test -s "$tmpdir/plain.list"

gpg --batch --yes --pinentry-mode loopback --passphrase-file "$passphrase_file" \
  --symmetric --cipher-algo AES256 --output "$encrypted_file" "$dump_file"
gpg --batch --yes --pinentry-mode loopback --passphrase-file "$passphrase_file" \
  --output "$decrypted_file" --decrypt "$encrypted_file"

# pg_restore --list receives a seekable decrypted archive, not a pipe.
pg16 pg_restore --list "/backup/nova-restored.dump" > "$tmpdir/decrypted.list"
test -s "$tmpdir/decrypted.list"

pg16 createdb --maintenance-db="$base_url" "$restore_db"
pg16 pg_restore --no-owner --no-acl --exit-on-error --dbname="$restore_url" "/backup/nova-restored.dump"

restored_courses="$(pg16 psql "$restore_url" -At -v ON_ERROR_STOP=1 -c 'SELECT COUNT(*) FROM "Course"')"
if [[ ! "$restored_courses" =~ ^[0-9]+$ ]] || (( restored_courses < 1 )); then
  echo "Restored database did not contain the expected seeded Course records." >&2
  exit 1
fi

echo "Encrypted archive listing and isolated restore passed; restored Course rows: $restored_courses"
