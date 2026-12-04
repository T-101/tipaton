#!/bin/sh
set -eu

# Build tools are required for both development and production builds.
npm ci --include=dev

exec "$@"
