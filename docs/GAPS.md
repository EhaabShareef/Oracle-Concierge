# Gaps & Opportunities (Phase 1)

## Quick Wins
- **Documented configuration** – capture current `.env` expectations and CLI flows in `docs/MAKE_IT_LLM.md` to reduce setup friction.
- **Schema catalog automation** – repurpose `src/ingest/oracleIntrospect.js` logic inside forthcoming `scripts/index_schema.py` for reproducible exports.
- **Retrieval configuration** – formalise chunking/embedding defaults in `configs/rag.yaml`; current logic relies on hard-coded thresholds in code.
- **Prompt hygiene** – extract hard-coded system prompt from `src/rag/llmClient.js` into `prompts/system.md` for easier iteration.
- **Logging hygiene** – enforce sensitive-field scrubbing before writing to `chat_logs` (extend existing `validateSQL` and logging hooks).

## Medium Priorities
- **Vector store setup** – no automation to ingest docs into pgvector; need idempotent `scripts/ingest_docs.py` and metadata versioning.
- **Tool separation** – consolidate `schemaSearch`/`planSQL`/`executeSQL` to future `db.plan`/`db.execute` primitives with guardrails (allowlists, LIMIT enforcement, parameter binding output).
- **Conversation policy** – craft explicit intent taxonomy & memory strategy; current behaviour implicit in agent code.
- **Evaluation coverage** – build doc/db/mixed evaluation suites with accuracy & grounding metrics; none exist today.
- **CI automation** – add `ci/agent-check.yml` to run lint/type/eval pipelines for reproducibility.

## Blockers & Risks
- **Oracle dependency** – live Oracle DB required for schema/cache population and SQL validation; need mock fixtures or local emulation for tests.
- **Corpus licensing/size** – `data/opera-docs-input` and `data/rag/corpus` large; ingestion must handle volume efficiently and respect licensing constraints.
- **Security** – lack of authentication/authorization on `/api/chat-llm` and no explicit RBAC for mutations (must be addressed before enabling writes).
- **Performance** – current RAG retrieval falls back to full corpus scanning; without embeddings this will be slow for large doc sets.
- **Observability** – minimal metrics; need structured logging for tool usage, retrieval decisions, and SQL execution outcomes for safety reviews.

