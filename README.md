# Brex Interview Starter

Full-stack scaffold for an AI-assisted coding interview.

## Estrutura

```text
backend/src/          # API Express
backend/prisma/       # Esquema e migrações Prisma
backend/tests/        # Testes da API
frontend/src/
  app/                # Telas e composição da aplicação
  components/         # Componentes visuais
  services/           # Chamadas à API
  types/              # Tipos TypeScript
  styles/             # Estilos globais
```

No Vite, `app/` não cria rotas automaticamente; novas telas precisam ser conectadas à aplicação.

## Rodar localmente

Requisitos: Docker com Compose e Node.js 20.19+ ou 22.12+.

1. Inicie o PostgreSQL, disponível na porta `15432` do host:

   ```bash
   docker compose up -d
   ```

2. Em outro terminal, instale e configure o backend:

   ```bash
   cd backend
   cp .env.example .env
   npm install
   npx prisma generate
   ```

   Para um banco novo e vazio, aplique as migrações:

   ```bash
   npx prisma migrate deploy
   ```

   Inicie a API:

   ```bash
   npm run dev
   ```

   API: http://localhost:8000. Health check: http://localhost:8000/health.

3. Em outro terminal, inicie o frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Interface: http://localhost:3000.

O frontend usa a API REST, com proxy local para a porta 8000. Ao publicar frontend e API em origens diferentes, configure `VITE_API_BASE_URL` no frontend e `CORS_ORIGINS` no backend.

## Comandos do Prisma

Execute no diretório `backend`:

```bash
npx prisma generate                    # Gerar o cliente
npx prisma migrate dev --name alteracao # Criar e aplicar migração de desenvolvimento
npx prisma migrate deploy              # Aplicar migrações existentes
npx prisma studio                      # Abrir interface para o banco
```

Para limpar o banco de desenvolvimento e reaplicar as migrações:

```bash
npx prisma migrate reset
```

**Atenção:** esse comando apaga todos os dados do banco configurado em `backend/.env`. Use-o somente em um banco descartável. O comando `migrate dev` também pode solicitar uma confirmação de reset se detectar inconsistências: não confirme em um banco com dados que deseje manter.

Para consultar o banco pelo terminal, execute na raiz do projeto:

```bash
docker compose exec db psql -U postgres -d brex
```

No `psql`, use `\dt` para listar tabelas, `SELECT * FROM messages;` para ver os dados e `\q` para sair. Os dados ficam no volume Docker `postgres_data`.

## Comandos do backend

No diretório `backend`:

```bash
npm run dev    # Desenvolvimento com recarga automática
npm run build  # Compilar TypeScript em dist/
npm start      # Iniciar o código compilado
npm test       # Testes de integração (requer banco de teste, veja abaixo)
```

### Testes

Configure `TEST_DATABASE_URL` em `backend/.env` com um banco PostgreSQL **separado e descartável**. O arquivo `.env.example` já contém uma configuração local. Com o Docker iniciado, execute:

```bash
cd backend
npm test
```

O comando cria o banco de teste se necessário e aplica as migrações. O usuário do PostgreSQL deve ter permissão para criar bancos. O nome do banco de teste deve terminar em `_test` e ser diferente do banco da aplicação. Os testes removem apenas as mensagens criadas por eles.

## Comandos do frontend

No diretório `frontend`:

```bash
npm run dev    # Desenvolvimento
npm run build  # Verificação de tipos e build de produção
npm start      # Visualizar o build de produção localmente
```
