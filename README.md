# Brex Interview Starter

Starter para praticar uma aplicação full-stack: React + TypeScript + Vite + Tailwind, FastAPI REST, SQLAlchemy e PostgreSQL.

## Estrutura

```text
backend/src/app/
  routes/       # Endpoints e validação HTTP
  controllers/  # Operações das mensagens
  models/       # Modelos SQLAlchemy
  schemas/      # Dados de entrada e saída
  database/     # Conexão e sessões do banco
frontend/src/
  app/          # Telas e composição da aplicação
  components/   # Componentes visuais
  services/     # Chamadas à API
  types/        # Tipos TypeScript
  styles/       # Estilos globais
```

No Vite, `app/` não cria rotas automaticamente; novas telas precisam ser conectadas à aplicação.

## Rodar localmente

Requisitos: Docker com Compose, Python 3.9+ e Node.js 18+.

1. Inicie o banco:

   ```bash
   docker compose up -d
   ```

2. Em outro terminal, inicie a API:

   ```bash
   cd backend
   cp .env.example .env
   python -m venv .venv
   source .venv/bin/activate
   pip install -e .
   uvicorn src.app.main:app --reload --port 8080
   ```

   API: http://localhost:8080/docs

3. Em outro terminal, inicie a nova interface:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Interface: http://localhost:3000

O frontend usa a API REST, com proxy local para a porta 8080. Ao publicar frontend e API em origens diferentes, configure `VITE_API_BASE_URL` no frontend e `CORS_ORIGINS` no backend.

## Ver o banco

```bash
docker compose exec db psql -U postgres -d brex
```

No `psql`, use `\dt` para listar tabelas, `SELECT * FROM messages;` para ver os dados e `\q` para sair. Os dados ficam no volume Docker `postgres_data`.

O projeto cria tabelas ausentes na inicialização sem apagar os dados. `create_all` não atualiza tabelas existentes: para mudanças posteriores no esquema, use migrações.

## Testes

Use um banco PostgreSQL **separado e descartável** para testes:

```bash
docker compose exec db createdb -U postgres brex_test
cd backend
pip install pytest 'httpx>=0.27,<0.28'
export DATABASE_URL='postgresql+psycopg://postgres:postgres@localhost:5432/brex_test'
export TEST_DATABASE_URL="$DATABASE_URL"
python -m pytest
```

O comando `createdb` é necessário apenas uma vez. O exemplo de senha do Compose é somente para desenvolvimento local.
