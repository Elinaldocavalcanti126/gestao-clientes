# Sistema de Gestão de Clientes

Aplicação full stack para cadastro, listagem e exclusão de clientes.

- **Frontend:** React.js (Vite) + Material UI
- **Backend:** Node.js + Express
- **Banco de dados:** Firebase Firestore

```
projeto-clientes/
├── backend/     → API REST (Node.js + Express + Firestore)
├── frontend/    → Interface web (React + Material UI)
└── README.md    → este arquivo
```

---

## Sumário

1. [Pré-requisitos](#1-pré-requisitos)
2. [Configurando o Firebase](#2-configurando-o-firebase)
3. [Rodando o Backend](#3-rodando-o-backend)
4. [Rodando o Frontend](#4-rodando-o-frontend)
5. [Endpoints da API](#5-endpoints-da-api)
6. [Estrutura de dados do Cliente](#6-estrutura-de-dados-do-cliente)
7. [Solução de problemas](#7-solução-de-problemas)

---

## 1. Pré-requisitos

Antes de começar, tenha instalado:

- **Node.js** versão 18 ou superior ([nodejs.org](https://nodejs.org))
- **npm** (já vem com o Node.js)
- Uma conta gratuita no **[Firebase](https://console.firebase.google.com)** (basta uma conta Google)

Para verificar se o Node está instalado corretamente:

```bash
node -v
npm -v
```

---

## 2. Configurando o Firebase

O projeto usa o **Firestore** (banco NoSQL gratuito do Firebase) para armazenar os clientes.

### 2.1. Criar o projeto no Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Clique em **"Adicionar projeto"**
3. Dê um nome ao projeto (ex: `clientes-app`) e siga o assistente (pode desativar o Google Analytics, não é necessário)
4. Aguarde a criação do projeto

### 2.2. Ativar o Firestore

1. No menu lateral, clique em **Build > Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Escolha o modo **"Iniciar no modo de teste"** (permite leitura/escrita livre por tempo limitado — suficiente para desenvolvimento)
4. Escolha a localização do servidor (ex: `southamerica-east1` para São Paulo) e confirme

> ⚠️ O "modo de teste" expira em 30 dias. Para produção, configure regras de segurança adequadas em **Firestore Database > Regras**.

### 2.3. Gerar a credencial de acesso (Service Account)

O backend precisa de uma credencial de administrador para falar com o Firestore:

1. No console do Firebase, clique no ⚙️ ao lado de "Visão geral do projeto" → **Configurações do projeto**
2. Vá na aba **"Contas de serviço"**
3. Clique em **"Gerar nova chave privada"** → confirme o download
4. Um arquivo `.json` será baixado (algo como `clientes-app-firebase-adminsdk-xxxxx.json`)
5. Renomeie esse arquivo para **`serviceAccountKey.json`**
6. Mova-o para dentro da pasta **`backend/`** (na raiz do backend, ao lado do `package.json`)

> 🔒 **Nunca** suba esse arquivo para o GitHub. Ele já está listado no `.gitignore` do backend por segurança, pois dá acesso administrativo ao seu banco de dados.

---

## 3. Rodando o Backend

```bash
cd backend
npm install
cp .env.example .env
```

Abra o arquivo `.env` gerado e confirme os valores (os padrões já funcionam para uso local):

```env
PORT=3001
FRONTEND_URL=http://localhost:3000
GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json
```

Confirme que o arquivo `serviceAccountKey.json` está na raiz da pasta `backend/` (veja seção 2.3).

Para iniciar o servidor em modo desenvolvimento (reinicia automaticamente a cada alteração):

```bash
npm run dev
```

Ou para rodar em modo normal:

```bash
npm start
```

Se tudo estiver certo, você verá no terminal:

```
🚀 Servidor rodando em http://localhost:3001
🔗 CORS liberado para: http://localhost:3000
```

Teste rapidamente no navegador ou via `curl`:

```bash
curl http://localhost:3001
# {"status":"ok","mensagem":"API de Clientes rodando."}
```

---

## 4. Rodando o Frontend

Em **outro terminal** (deixe o backend rodando):

```bash
cd frontend
npm install
cp .env.example .env
```

O arquivo `.env` já vem configurado para apontar para o backend local:

```env
VITE_API_URL=http://localhost:3001
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse no navegador:

```
http://localhost:3000
```

A aplicação abre diretamente na **tela de listagem de clientes**.

### Build de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `frontend/dist`, prontos para deploy em qualquer hospedagem estática (Vercel, Netlify, Firebase Hosting, etc).

---

## 5. Endpoints da API

URL base local: `http://localhost:3001`

| Método | Rota             | Descrição                          |
|--------|-------------------|-------------------------------------|
| POST   | `/clientes`       | Cadastra um novo cliente            |
| GET    | `/clientes`       | Lista todos os clientes             |
| GET    | `/clientes/:id`   | Busca um cliente pelo ID            |
| DELETE | `/clientes/:id`   | Exclui um cliente pelo ID           |

### Exemplo — Cadastrar cliente

```bash
curl -X POST http://localhost:3001/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Empresa Exemplo LTDA",
    "cnpj": "12.345.678/0001-99",
    "segmento": "Tecnologia",
    "cep": "60000-000",
    "endereco": "Av. Beira Mar",
    "numero": "100",
    "bairro": "Meireles",
    "cidade": "Fortaleza",
    "estado": "CE"
  }'
```

**Resposta (201 Created):**

```json
{
  "id": "aBcD1234efGh5678",
  "nome": "Empresa Exemplo LTDA",
  "cnpj": "12.345.678/0001-99",
  "segmento": "Tecnologia",
  "cep": "60000-000",
  "endereco": "Av. Beira Mar",
  "numero": "100",
  "bairro": "Meireles",
  "cidade": "Fortaleza",
  "estado": "CE",
  "criadoEm": "2026-06-18T12:00:00.000Z"
}
```

### Exemplo — Listar clientes

```bash
curl http://localhost:3001/clientes
```

### Exemplo — Excluir cliente

```bash
curl -X DELETE http://localhost:3001/clientes/aBcD1234efGh5678
```

Campos obrigatórios no cadastro: **nome**, **cnpj** e **segmento**. Os demais campos de endereço são opcionais.

---

## 6. Estrutura de dados do Cliente

| Campo      | Tipo   | Obrigatório | Descrição                       |
|------------|--------|:-----------:|----------------------------------|
| id         | string | gerado automaticamente | ID do documento no Firestore |
| nome       | string | ✅ | Razão social / nome do cliente |
| cnpj       | string | ✅ | CNPJ do cliente |
| segmento   | string | ✅ | Segmento de mercado |
| cep        | string |   | CEP do endereço |
| endereco   | string |   | Logradouro |
| numero     | string |   | Número do endereço |
| bairro     | string |   | Bairro |
| cidade     | string |   | Cidade |
| estado     | string |   | UF (2 letras) |
| criadoEm   | string | gerado automaticamente | Data/hora ISO do cadastro |

> 💡 A tela de cadastro do frontend possui busca automática de endereço por CEP (via API pública [ViaCEP](https://viacep.com.br)), preenchendo Endereço, Bairro, Cidade e Estado automaticamente.

---

## 7. Solução de problemas

**Erro `ERRO: Não foi possível carregar o arquivo de credenciais do Firebase` ao iniciar o backend**
→ Verifique se o arquivo `serviceAccountKey.json` está dentro da pasta `backend/`, e se o nome bate exatamente com o configurado em `GOOGLE_APPLICATION_CREDENTIALS` no `.env`.

**Erro de CORS no navegador (`blocked by CORS policy`)**
→ Confirme que `FRONTEND_URL` no `.env` do backend corresponde exatamente à URL onde o frontend está rodando (porta incluída).

**Tela de listagem mostra "Não foi possível carregar os clientes"**
→ Verifique se o backend está rodando (`npm run dev` dentro de `backend/`) e se `VITE_API_URL` no `.env` do frontend aponta para a porta correta.

**Erro de permissão do Firestore (`PERMISSION_DENIED`)**
→ As regras de segurança do Firestore podem ter expirado (modo de teste dura 30 dias). Vá em **Firestore Database > Regras** no console do Firebase e ajuste, por exemplo:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /clientes/{clienteId} {
      allow read, write: if true; // ⚠️ apenas para desenvolvimento
    }
  }
}
```

---

## Tecnologias utilizadas

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- [Material UI](https://mui.com)
- [React Router](https://reactrouter.com)
- [Axios](https://axios-http.com)
- [Node.js](https://nodejs.org) + [Express](https://expressjs.com)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup) + [Firestore](https://firebase.google.com/docs/firestore)
