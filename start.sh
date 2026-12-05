#!/usr/bin/env sh
# Local AI Chat - starts a tiny local web server and opens the app.
# Serving from http://localhost lets Ollama accept requests without extra setup.
cd "$(dirname "$0")" || exit 1
PORT="${PORT:-8765}"

if command -v python3 >/dev/null 2>&1; then PY=python3
elif command -v python >/dev/null 2>&1; then PY=python
else
  echo "Python 3 is required to run the local server."
  echo "Install it, or use the online version: https://saif-siddiqui06.github.io/local-ai-chat/"
  exit 1
fi

URL="http://localhost:$PORT/"
echo ""
echo "  Local AI Chat is running at $URL"
echo "  Press Ctrl+C to stop."
echo ""
(
  sleep 1
  if command -v open >/dev/null 2>&1; then open "$URL"
  elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"
  fi
) >/dev/null 2>&1 &
exec "$PY" -m http.server "$PORT" --bind 127.0.0.1
