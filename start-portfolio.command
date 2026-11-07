#!/bin/zsh

cd "$(dirname "$0")"

CODEX_NODE_BIN="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin"
CODEX_PNPM="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm"

if [ -x "$CODEX_PNPM" ]; then
  export PATH="$CODEX_NODE_BIN:$PATH"
  "$CODEX_PNPM" start
  exit $?
fi

if command -v pnpm >/dev/null 2>&1; then
  pnpm start
  exit $?
fi

if command -v npm >/dev/null 2>&1; then
  if [ ! -d "node_modules" ]; then
    npm install
  fi

  npm start
  exit $?
fi

cat <<'MESSAGE'
Could not find pnpm or npm.

Please install Node.js from https://nodejs.org, then open a new Terminal window
and run:

  cd "/Users/the_blessed_one/Documents/Web app projects/2026-06-20/Web Portfolio V.2"
  npm install
  npm start
MESSAGE

read "reply?Press Enter to close this window..."
