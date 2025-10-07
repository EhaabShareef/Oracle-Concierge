# Query Concierge

A lightweight "chat with your schema & data" bot that:
- understands table/column names and relationships (from Oracle)
- builds **safe, bind-param** SQL for common `SELECT` use cases
- **learns** synonyms, preferred joins, and query templates over time (stored in MySQL)

## Quick Start

1. **Prerequisites**
   - Node 18+ (recommended 20+)
   - Oracle Instant Client (needed by `oracledb`)
   - MySQL 8+ (local or remote)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   - Copy `.env.example` to `.env`
   - Configure Oracle connection details:
     - `ORACLE_HOST` - Oracle database host
     - `ORACLE_PORT` - Oracle database port (default: 1521)
     - `ORACLE_SERVICE_NAME` - Oracle service name (e.g., XE, ORCL)
     - `ORACLE_USER` - Oracle username
     - `ORACLE_PASSWORD` - Oracle password
   - Configure database connection details (MySQL or PostgreSQL):
     - For MySQL: Set `DATABASE_TYPE=mysql` and configure MySQL variables
     - For PostgreSQL: Set `DATABASE_TYPE=postgres` and configure PostgreSQL variables

4. **Setup Database**
   
   **Using Migrations (Recommended)**
   ```bash
   npm run migrate:setup    # Create database (PostgreSQL only)
   npm run migrate          # Create all tables
   ```
   
   **Manual Setup (Alternative)**
   
   **Option A: MySQL**
   ```bash
   mysql -u root -p < sql/mysql_schema.sql
   ```
   
   **Option B: PostgreSQL**
   ```bash
   createdb assistant_cache
   psql -d assistant_cache -f sql/postgres_schema.sql
   ```

5. **Ingest Oracle metadata**
   ```bash
   npm run reload-cache
   ```

6. **Start the server**
   ```bash
   npm start
   ```

7. **Test the API**
   - Visit `http://localhost:8080/` for the web UI
   - Or POST to `/api/ask` with natural language queries

## Example Queries

- "columns in reservations"
- "which table has guest_id"
- "bookings where status=confirmed order by created_at desc limit 100"
- "reservations with guest name like ali%"

## API Endpoints

- `POST /api/ask` - Process natural language queries
- `POST /api/feedback` - Provide feedback for learning

## Safety Features

- Read-only Oracle user with `SELECT` permissions only
- Identifier allowlisting from cache
- Bind parameters for all user inputs
- Query timeouts and row limits
- Comprehensive logging and audit trails

## ORM & Migrations

Query Concierge includes a custom lightweight ORM with migration support:

### **Available Commands:**
```bash
npm run migrate:setup    # Create database if it doesn't exist (PostgreSQL only)
npm run migrate          # Run all pending migrations
npm run migrate:status   # Show migration status
npm run migrate:rollback # Rollback last batch
npm run migrate:fresh    # Drop all tables and re-run migrations
```

### **Using the ORM:**
```javascript
import { models } from './src/orm/models.js';

// Create a new table entry
const table = await models.TablesCache.create({
  id: 'HR.EMPLOYEES',
  owner: 'HR',
  table_name: 'EMPLOYEES',
  table_comment: 'Employee information'
});

// Find tables by owner
const hrTables = await models.TablesCache.findByOwner('HR');

// Search synonyms
const synonyms = await models.Synonyms.findByTarget('table', 'HR.EMPLOYEES');
```

## Architecture

This is a **server-side implementation** that provides APIs for natural language to SQL conversion. The final client-facing query builder can plug into these APIs later.

See `IMPLEMENTATION.md` for detailed development phases and technical specifications.
