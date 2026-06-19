#!/usr/bin/env bash
# Script de configuração inicial do projeto.
# Instala as dependências do backend e do frontend e cria os arquivos .env
# a partir dos respectivos .env.example (caso ainda não existam).

set -e

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "==> Configurando backend..."
cd "$RAIZ/backend"
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "    Criado backend/.env"
fi

if [ ! -f serviceAccountKey.json ]; then
  echo ""
  echo "    ⚠️  ATENÇÃO: backend/serviceAccountKey.json não encontrado."
  echo "    Siga as instruções da seção 2 do README.md para gerar esse arquivo"
  echo "    no console do Firebase antes de iniciar o backend."
  echo ""
fi

echo "==> Configurando frontend..."
cd "$RAIZ/frontend"
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "    Criado frontend/.env"
fi

echo ""
echo "✅ Setup concluído!"
echo ""
echo "Para iniciar o projeto, abra dois terminais:"
echo "  Terminal 1: cd backend  && npm run dev"
echo "  Terminal 2: cd frontend && npm run dev"
echo ""
echo "Ou rode ./start.sh para iniciar os dois ao mesmo tempo."
