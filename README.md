# Query Concierge

A modern, AI-powered database intelligence platform that transforms how you interact with your OPERA database. Query Concierge combines natural language processing, machine learning, and a beautiful web interface to make database queries intuitive and intelligent.

## 🌟 **Key Features**

### **🤖 AI-Powered Chat Interface**

- **Natural Language Queries**: Ask questions in plain English
- **Dual Mode**: Switch between traditional and AI-powered responses
- **Real-time Learning**: Continuously improves from user interactions
- **Context-Aware**: Understands your specific database schema and relationships

### **📊 Comprehensive Analytics**

- **Learning Dashboard**: Track AI improvements and synonym learning
- **Performance Metrics**: Monitor query times and token usage
- **Connection Monitoring**: Real-time health checks for all services
- **Cache Management**: Schema cache statistics and refresh capabilities

### **📚 Knowledge Base**

- **Document Corpus**: Browse and search your 3,342 database documentation files
- **Schema Browser**: Visual exploration of tables, columns, and relationships
- **RAG Integration**: Retrieval-Augmented Generation for enhanced context

### **🔧 Advanced Tools**

- **Visual Query Builder**: Drag-and-drop SQL construction
- **Connection Testing**: Monitor Oracle, PostgreSQL, MySQL, and LLM services
- **Migration Support**: Built-in database schema management
- **Safety Features**: Read-only access with comprehensive audit trails

## 🚀 **Quick Start**

### **Prerequisites**

- **Node.js 18+** (recommended 20+)
- **Oracle Instant Client** (needed by `oracledb`)
- **PostgreSQL 12+** or **MySQL 8+** (for cache storage)
- **Ollama** (for AI-powered features, optional)

### **1. Install Dependencies**

```bash
npm install
```

### **2. Environment Setup**

Copy `.env.example` to `.env` and configure:

**Oracle Database Connection:**

```env
ORACLE_HOST=localhost
ORACLE_PORT=1521
ORACLE_SERVICE_NAME=XE
ORACLE_USER=your_oracle_user
ORACLE_PASSWORD=your_oracle_password
```

**Cache Database (PostgreSQL recommended):**

```env
DATABASE_TYPE=postgres
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=your_postgres_user
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_DATABASE=query_concierge_cache
```

**AI Features (Optional):**

```env
RAG_ENABLED=true
LLM_PROVIDER=ollama
LLM_HOST=http://localhost:11434
LLM_MODEL=llama3.1:8b
```

### **3. Database Setup**

**Using Migrations (Recommended):**

```bash
npm run migrate:setup    # Create database (PostgreSQL only)
npm run migrate          # Create all tables
```

**Manual Setup (Alternative):**

```bash
# PostgreSQL
createdb query_concierge_cache
psql -d query_concierge_cache -f sql/postgres_schema.sql

# MySQL
mysql -u root -p < sql/mysql_schema.sql
```

### **4. Build and Start**

```bash
# Build the React UI
npm run build:ui

# Start the server
npm start
```

### **5. Access the Application**

- **Web UI**: Visit `http://localhost:8080`
- **API**: POST to `/api/ask` or `/api/chat-llm`

## 🎯 **Example Queries**

Try these natural language queries:

**Schema Exploration:**

- "What tables contain customer information?"
- "Show me columns in the reservations table"
- "Find all tables related to payments"
- "Which table has guest_id column?"

**Data Queries:**

- "Show me bookings where status=confirmed order by created_at desc limit 100"
- "Find reservations with guest name like ali%"
- "List all active reservations for today"
- "Show me guest information for reservation ID 12345"

## 📡 **API Endpoints**

### **Core Endpoints**

- `POST /api/ask` - Traditional natural language queries
- `POST /api/chat-llm` - AI-powered queries with LLM integration
- `POST /api/feedback` - Provide feedback for learning

### **Management Endpoints**

- `GET /api/cache/status` - Cache statistics and health
- `POST /api/cache/reload` - Refresh schema cache
- `GET /api/knowledge/stats` - Document corpus statistics
- `GET /api/learning/stats` - AI learning analytics
- `GET /api/connections/status` - Service connection status

### **Development Endpoints**

- `GET /health` - Health check
- `GET /api/tables` - List all cached tables
- `GET /api/columns` - List columns (optionally filtered by table)

## 🔒 **Safety Features**

- **Read-only Access**: Oracle user with `SELECT` permissions only
- **Identifier Allowlisting**: Only cached table/column names allowed
- **Bind Parameters**: All user inputs safely parameterized
- **Query Limits**: Timeouts and row count restrictions
- **Audit Trails**: Comprehensive logging and monitoring
- **Input Validation**: SQL injection protection and syntax validation

## 🛠️ **Development**

### **Development Mode**

```bash
# Terminal 1: Start the backend server with hot reload
npm run dev

# Terminal 2: Start the React development server
npm run dev:ui
```

### **Available Scripts**

```bash
npm start              # Start production server
npm run dev            # Start development server with hot reload
npm run dev:ui         # Start React development server
npm run build:ui       # Build React UI for production
npm run reload-cache   # Refresh Oracle schema cache
```

### **Database Migrations**

```bash
npm run migrate:setup    # Create database (PostgreSQL only)
npm run migrate          # Run all pending migrations
npm run migrate:status   # Show migration status
npm run migrate:rollback # Rollback last batch
npm run migrate:fresh    # Drop all tables and re-run migrations
```

### **Testing**

```bash
# Run chatbot functionality tests
node scripts/tests/test-chatbot.js

# Test LLM integration (requires Ollama)
node scripts/tests/test-llm-integration.js

# Debug schema issues
node scripts/debug/check-schema.js
```

## 📁 **Project Structure**

```txt
query-concierge/
├── src/
│   ├── frontend/          # React UI components and pages
│   ├── server/            # Express.js API server
│   ├── cache/             # Schema caching system
│   ├── rag/               # Retrieval-Augmented Generation
│   ├── training/          # Corpus building and embeddings
│   └── orm/               # Database models and migrations
├── scripts/               # Test and debug scripts
│   ├── tests/             # Integration tests
│   ├── debug/             # Debug utilities
│   └── logs/              # Test execution logs
├── data/                  # Application data and corpus
├── sql/                   # Database schemas
└── dist/                  # Built React application
```

## 🧠 **AI Learning System**

Query Concierge features an advanced learning system that:

- **Learns Synonyms**: Automatically discovers table/column aliases
- **Pattern Recognition**: Identifies common query patterns
- **Feedback Integration**: Improves based on user ratings
- **Performance Optimization**: Learns faster query paths
- **Context Understanding**: Builds knowledge about your schema

## 🎉 **Ready to Use!**

Your Query Concierge system now includes:

- ✅ Modern React UI with comprehensive navigation
- ✅ AI-powered chat with LLM integration
- ✅ Real-time learning analytics and insights
- ✅ Visual query builder and connection monitoring
- ✅ Advanced cache management and document corpus
- ✅ Comprehensive testing and debugging tools
- ✅ Professional project organization

**Start the server and explore your OPERA database with natural language!** 🚀
