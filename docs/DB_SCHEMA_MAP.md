# Database Schema Map (Phase 1 Snapshot)

_Source artifacts: `sql/postgres_schema.sql`, `sql/mysql_schema.sql`, `sql/chat_sessions_schema.sql`, `sql/rag_schema.sql`._

## 1. Logical Areas
- **Schema cache (Postgres/MySQL)** – stores Oracle metadata, relationships, chat logs, and feedback.
- **Chat sessions extension** – threads, summaries, and extended chat log fields.
- **RAG vector store (Postgres + pgvector)** – embeddings for documentation corpus and query telemetry.

## 2. Table Inventory
| Table | Key Columns / PK | Purpose | Notable Indexes | Approx. Row Count* | Sensitivity |
| --- | --- | --- | --- | --- | --- |
| `tables_cache` | `id` (OWNER.TABLE) | Oracle table metadata, importance flags | owner, table_name, priority, operational_importance | TBD (populated via Oracle introspection) | Low – contains table names & business context |
| `columns_cache` | `id` (OWNER.TABLE.COLUMN) | Column metadata & business context | table_id, column_name, data_type, column_importance | TBD | Medium – column comments might include sensitive info |
| `relationships` | serial/int PK | FK/heuristic relationships between tables | left_table_id, right_table_id | TBD | Low |
| `synonyms` | serial/int PK | Alias mapping for tables/columns | alias (GIN/BTREE) | TBD | Low |
| `query_templates` | serial/int PK | Stored AST templates | none beyond PK | Small | Low |
| `chat_logs` | serial/int PK | Conversation history, SQL previews | session_id, ts, intent | Growing; depends on usage | Medium – stores user queries |
| `feedback` | serial/int PK | User feedback on chats | chat_log_id FK | Small | Medium |
| `chat_sessions` | `id` (string) | Conversation threads w/ summary JSON | created_at, updated_at, is_active | Growing | Medium |
| `rag.documents` | serial PK, `doc_id` unique | Stored docs + embeddings | HNSW on embedding, metadata GIN, FTS indexes | Large (~3k docs expected) | Medium – doc text |
| `rag.chunks` | serial PK | Chunked doc segments + embeddings | HNSW on embedding | Large (chunked) | Medium |
| `rag.query_logs` | serial PK | Semantic search telemetry | created_at index | TBD | Medium |
| `rag.feedback` | serial PK | Relevance feedback | query_log_id, document_id | Small | Medium |

\*Row counts require live DB; values currently unknown pending connection.

## 3. Relationships & Dependencies
- `columns_cache.table_id` → `tables_cache.id` (implicit; enforced at application level).
- `relationships.left_table_id/right_table_id` reference `tables_cache.id` (no FK in SQL but logical).
- `synonyms.target_id` references either `tables_cache.id` or `columns_cache.id` depending on `target_kind`.
- `feedback.chat_log_id` → `chat_logs.id` (FK in Postgres schema).
- `chat_logs.session_id` → `chat_sessions.id` (FK added in `chat_sessions_schema.sql`).
- RAG schema uses explicit FKs:
  - `rag.chunks.doc_id` → `rag.documents.doc_id`.
  - `rag.feedback.query_log_id` → `rag.query_logs.id`.
  - `rag.feedback.document_id` → `rag.documents.id`.

## 4. Column Highlights & Types
- `tables_cache` includes operational metadata (`priority`, `operational_importance`, `business_context`).
- `columns_cache` stores descriptive text fields (`business_purpose`, `usage_context`, `data_examples`).
- `chat_logs` extended columns: `session_id`, `message_role`, `message_content`, `tool_calls`, `quality_score`.
- RAG embeddings defined as `VECTOR(1536)` (adjust dimension if embedding model changes).

## 5. Sensitive Data Considerations
- **Potential PII:** Not currently stored, but chat logs may capture user-entered values. Need redaction policy before production.
- **Credentials:** Connection info supplied via environment variables only.
- **Access patterns:** Oracle interactions happen via `executeSQL` tool using `oracledb` with binds; ensure read-only credentials in production.

## 6. Schema Extraction Status
- Combined SQL artifacts written to `tmp/schema.sql` for reference.
- Next step in Phase 3: programmatic schema catalog export (`scripts/index_schema.py`) to populate `data/schema_catalog.json`.

