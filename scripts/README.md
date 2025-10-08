# Scripts Directory

This directory contains all test, debug, and utility scripts for the Query Concierge project.

## Directory Structure

```
scripts/
├── tests/          # Test scripts
├── debug/          # Debug and utility scripts  
├── logs/           # Test execution logs
└── README.md       # This file
```

## Test Scripts (`tests/`)

### `test-chatbot.js`
- **Purpose**: Comprehensive chatbot functionality testing
- **Usage**: `node scripts/tests/test-chatbot.js`
- **Description**: Tests various chatbot intents including find_table, find_columns, find_by_column, and run_select
- **Output**: Generates detailed test logs in `logs/` directory

### `test-llm-integration.js`
- **Purpose**: Tests LLM integration with the `/api/chat-llm` endpoint
- **Usage**: `node scripts/tests/test-llm-integration.js`
- **Description**: Verifies LLM functionality, tool calling, and response handling
- **Requirements**: Requires Ollama service to be running

## Debug Scripts (`debug/`)

### `check-schema.js`
- **Purpose**: Validates database schema cache integrity
- **Usage**: `node scripts/debug/check-schema.js`
- **Description**: Checks for missing tables, columns, and relationships in the cache

### `debug-synonyms.js`
- **Purpose**: Debug synonym learning and weighting
- **Usage**: `node scripts/debug/debug-synonyms.js`
- **Description**: Analyzes synonym patterns and weights in the learning system

### `tmp-cache-test2.mjs`
- **Purpose**: Temporary cache testing script
- **Usage**: `node scripts/debug/tmp-cache-test2.mjs`
- **Description**: Experimental cache testing (may be removed in future versions)

## Logs (`logs/`)

Contains test execution logs with timestamps:
- `test-chatbot-YYYY-MM-DDTHH-MM-SS-sssZ.log`: Detailed test results from chatbot tests

## Running Scripts

All scripts should be run from the project root directory:

```bash
# Run chatbot tests
node scripts/tests/test-chatbot.js

# Test LLM integration
node scripts/tests/test-llm-integration.js

# Debug schema issues
node scripts/debug/check-schema.js

# Debug synonyms
node scripts/debug/debug-synonyms.js
```

## Prerequisites

- Node.js environment
- Query Concierge server running (for integration tests)
- Ollama service running (for LLM tests)
- Database connections configured

## Notes

- Test logs are automatically timestamped and saved to `logs/` directory
- Debug scripts may modify cache or database state - use with caution
- Some scripts require specific environment variables to be set
- Always ensure the main application server is running before executing integration tests
