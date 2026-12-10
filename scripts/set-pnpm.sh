#!/bin/sh
# Sets the pnpm version in every project and Dockerfile and updates the lockfiles.
# Usage: scripts/set-pnpm.sh 12.27.0
set -e
[ -n "$1" ] || { echo "Usage: scripts/set-pnpm.sh <version>"; exit 1; }
cd "$(git rev-parse --show-toplevel)"
for lock in $(git ls-files '*pnpm-lock.yaml'); do
  echo "$(dirname "$lock")"
  (cd "$(dirname "$lock")" &&
    pnpm pkg set packageManager=pnpm@$1 devEngines.packageManager.version=^$1 &&
    pnpm install --lockfile-only --silent)
done
for dockerfile in $(git ls-files '*Dockerfile'); do
  perl -pi -e "s/pnpm\@[0-9.]+/pnpm\@$1/g" "$dockerfile"
done
