#!/bin/bash

# Migration script for PostgreSQL
# Usage: ./scripts/migrate.sh

set -e

DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_USER=${DB_USER:-postgres}
DB_PASSWORD=${DB_PASSWORD:-postgres}
DB_NAME=${DB_NAME:-link_me}

export PGPASSWORD=$DB_PASSWORD

echo "Running migrations..."

for migration in migrations/*.sql; do
    if [ -f "$migration" ]; then
        echo "Applying migration: $migration"
        psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$migration"
    fi
done

echo "Migrations completed successfully!"

