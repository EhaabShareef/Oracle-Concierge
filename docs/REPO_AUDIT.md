# Repository Audit – Oracle Concierge (Phase 1)

## 1. Project Overview
- **Purpose:** Natural-language interface for OPERA/Oracle databases with chat UI, schema learning, and retrieval-augmented assistance.
- **Runtime:** Node.js (Express backend, Vite/React frontend). Entry point `index.js` bootstraps `src/server/app.js` which hosts REST API & static UI.
- **Primary responsibilities by layer:**
  - `src/server/` – Express routes, tool orchestration, chat session management, logging.
  - `src/cache/` – Loads schema cache from relational store into in-memory Fuse indices for fuzzy matching.
  - `src/rag/` – LLM invocation, retrieval strategies, agentic orchestration.
  - `src/ast/`, `src/sqlgen/`, `src/nlp/` – Query understanding and SQL generation stack.
  - `src/learn/` – Feedback loops, conversation summarization, quality scoring, business term learning.
  - `src/db/`, `src/orm/` – Database connectors (Oracle primary, MySQL/Postgres for cache) & lightweight ORM models.
  - `data/` – Seed corpus (`data/rag/corpus/**`), OPERA docs (`data/opera-docs-input/**`), analysis artifacts.

## 2. Services, Scripts & Configs
- **Backend service:** `npm start` → `index.js` → Express app. Health endpoint at `/health`, API under `/api/*`.
- **Frontend:** React app in `src/frontend/`, built with `npm run build:ui`, served from `/dist`.
- **Scripts:**
  - Cache/migration utilities under `src/scripts/` (e.g., `reloadCache.js`, `migrate.js`).
  - Analytics scripts in root `scripts/` folder (`analyze-table-usage.js`, etc.).
  - Training utilities in `src/training/` (embedding, corpus analysis) and `src/ingest/oracleIntrospect.js` for schema ingestion.
- **Configuration loading:** `src/config/index.js` reads `.env` (see `env.example`). Supports Oracle, MySQL, Postgres DSNs, and RAG/LLM toggles.
- **Environment variables:**
  - Database credentials (`ORACLE_*`, `MYSQL_*`, `POSTGRES_*`).
  - LLM parameters (`LLM_PROVIDER`, `LLM_MODEL`, `LLM_HOST`, `LLM_API_KEY`).
  - RAG toggles (`RAG_ENABLED`, `RAG_VECTOR_PROVIDER`, etc.).
  - Limits (`DEFAULT_LIMIT`, `MAX_LIMIT`).

## 3. Current LLM & Tooling Implementation
- **LLM client:** `src/rag/llmClient.js` with provider switch for Ollama (default), OpenAI, Azure. Hard-coded system prompt emphasises tool use & hotel terminology.
- **Agent framework:** `src/rag/agenticLLM.js` orchestrates multi-step tool usage (`schemaSearch`, `planSQL`, `executeSQL`, etc.). Tools defined in `src/server/tools/index.js` reuse existing AST+SQL pipelines.
- **Retrieval:** `src/rag/retrieval.js` and `src/rag/retrievalStructured.js` fetch doc context.
  - Supports Postgres vector search, embedding search via `src/training/embedCorpus.js`, and file-based fallback with heuristics boosting OPERA docs.
  - Configured via `cfg.rag` (thresholds, corpus dir). Relies on `data/rag/corpus` markdown and `data/opera-docs-input` for knowledge.
- **Caching & memory:** `src/cache/cacheService.js` loads schema caches into memory using Fuse for fuzzy match. `src/learn/contextSummarization.js` summarises sessions into `chat_sessions` tables for context reuse.
- **Chat workflow:** `/api/chat-llm` route (`src/server/routes/chatLLM.js`) handles sessions, RAG retrieval, LLM call, logging results to ORM models, assessing response quality, and learning synonyms.

## 4. Database Access Points
- **Primary DB connectors:**
  - `src/db/oracle.js` – Oracle connection pool via `oracledb` (with `withOra` helper, parameter binding enforced).
  - `src/db/mysql.js`, `src/db/postgres.js` – Provide connection pools for cache store.
- **ORM & cache models:** `src/orm/models.js` defines operations on `tables_cache`, `columns_cache`, `relationships`, `synonyms`, `chat_logs`, etc.
- **Schema ingestion:** `src/ingest/oracleIntrospect.js` queries Oracle system tables to populate cache DB.
- **SQL generation:** `src/sqlgen/oracleGen.js` converts AST to SQL enforcing read-only queries (SELECT-only, `FETCH FIRST` limit, dangerous keyword blocklist).
- **Migrations:** SQL DDL in `/sql/*.sql` for MySQL/Postgres caches and `sql/rag_schema.sql` for pgvector index.

## 5. Knowledge Sources & Assets
- **Documentation corpus:**
  - `data/rag/corpus/<schema>/<SCHEMA__TABLE>.md` – thousands of markdown files describing Oracle tables.
  - `data/opera-docs-input/*.md` – OPERA application setting references.
- **Embedded analysis:** `data/rag/corpus-analysis.json` summarises corpus statistics.
- **Code-based guides:** Primary README plus inline comments across `src/learn`, `src/rag`, `src/sqlgen` provide implementation notes. No dedicated `/docs` prior to this phase.
- **Structured knowledge:** SQL DDL files, JSON configs under `src/config/tablePriorities.js`, `data/rag` metadata.

## 6. Security & Compliance Review
- **Secrets handling:** `.env` expected for DB creds and API keys. `env.example` contains placeholders; no secrets committed.
- **Sensitive data risks:**
  - `tables_cache`/`columns_cache` include business context metadata; potential PII not present but table names may be sensitive.
  - RAG corpus contains OPERA documentation—likely public, but ensure licensing.
  - Tooling currently allows `executeSQL` to run any SELECT without column allowlist; guardrails rely on AST builder & validator.
  - Logs (`chat_logs` table) store user queries/responses; no explicit PII redaction.
- **Network exposure:** Express server exposes `/api` endpoints; CORS open in development. Need authentication/authorization (not currently implemented).
- **LLM prompt:** Encourages tool use but no explicit mention of PII redaction or RBAC; to be hardened in later phases.

## 7. Observability & Ops
- **Logging:** Pino logger configured in `src/server/app.js` with pretty printing in development.
- **Metrics:** No formal metrics/health beyond `/health`. Response quality scoring stored in DB via `src/learn/responseQuality.js`.
- **Testing:** Minimal – `npm test` placeholder; manual scripts in `scripts/tests/` for chatbot & LLM integration.

## 8. Current Gaps Relative to Mission
- No dedicated documentation for architecture/RAG/DB agent (being added via this work order).
- No automated evaluation harness; manual scripts only.
- Vector store optional; fallback retrieval is heuristic and lacks embeddings pipeline automation.
- SQL guardrails basic (SELECT-only) without explicit join policies, column/table allowlists, or confirmation steps.
- Conversation memory exists via chat sessions but lacks structured intent taxonomy & policy documentation.
- CI workflow for lint/type/evals absent.

## 9. Next Steps (per Phase Plan)
- Finalise schema mapping (`docs/DB_SCHEMA_MAP.md`) & gaps analysis (`docs/GAPS.md`).
- Design reproducible ingestion/indexing pipelines with local vector store.
- Implement robust SQL planning guardrails, confirmation loops, and tool separation (`db.plan`, `db.execute`, `db.sample`).
- Build evaluation suite with doc/DB/mixed cases and integrate into CI.

