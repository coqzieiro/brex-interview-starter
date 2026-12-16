# Brex Interview Starter

Full-stack scaffold for an AI-assisted coding interview.

**Requisitos:** Node.js 20.19+ ou 22.12+, npm e Docker Compose.

## Iniciar

Execute os comandos a partir da raiz do projeto, em terminais separados.

### 1. Banco de dados

```bash
docker compose up -d
```

PostgreSQL: `localhost:15432`. Os dados ficam no volume `postgres_data`.

### 2. Backend

```bash
cd backend
cp -n .env.example .env
npm install
npx prisma generate
npm start
```

Em um banco novo e vazio, aplique as migrações e inicie a API:

```bash
npx prisma migrate deploy
npm run dev
```

API: http://localhost:8000 
Health check: http://localhost:8000/health.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Interface: http://localhost:3000. 

## Testes

No diretório `backend`:

```bash
npm run test:unit        # Unitários, sem banco de dados
npm run test:integration # Integração com PostgreSQL (TEST_DATABASE_URL)
npm test                 # Ambos
```

No diretório `frontend`:

```bash
cd frontend
npm run check
```
O frontend ainda não possui testes automatizados. 

## Comandos úteis

```bash
npx prisma studio                      # Visualizar o banco
npx prisma migrate dev --name alteracao # Criar migração de desenvolvimento
npx prisma migrate deploy              # Aplicar migrações existentes
npx prisma migrate reset               # Reseta o banco de dados 
npm run build                          # Compilar o backend/frontend
```
