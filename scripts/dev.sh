#!/usr/bin/env bash
set -euo pipefail

# Always run from repository root even if invoked elsewhere.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${REPO_ROOT}"

if ! command -v bundle >/dev/null 2>&1; then
  echo "Error: bundler is not installed in the active environment."
  echo "Activate your conda env and run: gem install bundler"
  exit 1
fi

echo "Checking gems..."
if ! bundle check >/dev/null 2>&1; then
  echo "Installing missing gems..."
  bundle install
fi

echo "Starting Jekyll at http://127.0.0.1:4000"
exec bundle exec jekyll serve --livereload "$@"
