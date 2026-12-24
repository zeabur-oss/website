#!/usr/bin/env bash
# The format checks. CI and the pre-commit hook (scripts/hooks/pre-commit) both run them.
set -euo pipefail
cd "$(dirname "$0")/.."

# Only the dev shell has nixfmt.
if command -v nixfmt >/dev/null; then
  nixfmt --check flake.nix
fi
if [[ -x node_modules/.bin/oxfmt ]]; then
  bun run fmt:check
else
  echo "oxfmt is not installed: run bun install to check the site files too" >&2
fi
