#!/usr/bin/env bash
# Inicia o backend e o frontend simultaneamente em modo desenvolvimento.
# Pressione Ctrl+C para encerrar ambos.

set -e

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cleanup() {
  echo ""
  echo "Encerrando processos..."
  kill 0
}
trap cleanup EXIT INT TERM

echo "==> Iniciando backend (http://localhost:3001)..."
(cd "$RAIZ/backend" && npm run dev) &

sleep 2

echo "==> Iniciando frontend (http://localhost:3000)..."
(cd "$RAIZ/frontend" && npm run dev) &

wait
