# Backend — API de Clientes

API REST em Node.js + Express, persistindo dados no Firebase Firestore.

Veja o [README principal](../README.md) para o passo a passo completo de configuração do Firebase e execução do projeto.

## Início rápido

```bash
npm install
cp .env.example .env
# coloque o arquivo serviceAccountKey.json nesta pasta (veja README principal)
npm run dev
```

## Estrutura

```
backend/
├── src/
│   ├── config/
│   │   └── firebase.js          → inicialização do Firebase Admin SDK
│   ├── controllers/
│   │   └── clienteController.js → validação e tratamento das requisições
│   ├── services/
│   │   └── clienteService.js    → acesso ao Firestore
│   ├── routes/
│   │   └── clienteRoutes.js     → definição das rotas /clientes
│   └── server.js                → ponto de entrada (Express + CORS)
├── .env.example
└── package.json
```
