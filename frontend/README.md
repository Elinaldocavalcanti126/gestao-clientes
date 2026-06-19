# Frontend — Gestão de Clientes

Interface web em React (Vite) + Material UI para o sistema de gestão de clientes.

Veja o [README principal](../README.md) para o passo a passo completo de execução do projeto.

## Início rápido

```bash
npm install
cp .env.example .env
npm run dev
```

Acesse: http://localhost:3000

## Estrutura

```
frontend/
├── src/
│   ├── components/
│   │   └── Header.jsx           → cabeçalho com a barra superior (AppBar)
│   ├── pages/
│   │   ├── ListaClientes.jsx    → tela inicial: listagem + exclusão
│   │   └── CadastroCliente.jsx  → tela de cadastro de novo cliente
│   ├── services/
│   │   └── api.js               → chamadas HTTP (axios) ao backend
│   ├── theme.js                 → tema do Material UI
│   ├── App.jsx                  → definição das rotas
│   └── main.jsx                 → ponto de entrada da aplicação
├── index.html
├── vite.config.js
└── package.json
```

## Telas

- **`/`** — Listagem de clientes (ID, Nome, CNPJ, Segmento) com botão "NOVO" e exclusão via ícone de lixeira
- **`/clientes/novo`** — Formulário de cadastro (Nome, CNPJ, Segmento, CEP, Endereço, Número, Bairro, Cidade, Estado), com busca automática de endereço por CEP
