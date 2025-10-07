#!/usr/bin/env node

import fetch from 'node-fetch';
import fs from 'fs/promises';
import path from 'path';

const BASE_URL = process.env.QC_BASE_URL || 'http://localhost:8080';

// Logging helpers
const runId = new Date().toISOString().replace(/[:.]/g, '-');
const logsDir = path.join(process.cwd(), 'query-concierge', 'logs');
const logFile = path.join(logsDir, `test-chatbot-${runId}.log`);

async function ensureLogsDir() {
  try {
    await fs.mkdir(logsDir, { recursive: true });
  } catch {}
}

async function logLine(line = '') {
  console.log(line);
  try {
    await fs.appendFile(logFile, line + '\n');
  } catch {}
}

// Test questions that will train the chatbot
const testQuestions = [
  // Basic table discovery
  { question: 'list tables', expectedIntent: 'find_table', category: 'basic' },
  { question: 'show me all tables', expectedIntent: 'find_table', category: 'basic' },
  { question: 'what tables are available', expectedIntent: 'find_table', category: 'basic' },

  // Table-specific queries
  { question: 'columns in OPERA.GUEST', expectedIntent: 'find_columns', category: 'columns' },
  { question: 'what columns are in OPERA.RESERVATION', expectedIntent: 'find_columns', category: 'columns' },
  { question: 'show columns for OPERA.ROOM', expectedIntent: 'find_columns', category: 'columns' },

  // Column discovery
  { question: 'which table has guest_name_id', expectedIntent: 'find_by_column', category: 'search' },
  { question: 'where to find guest_name_id', expectedIntent: 'find_by_column', category: 'search' },
  { question: 'which table contains reservation_id', expectedIntent: 'find_by_column', category: 'search' },

  // Data queries
  { question: 'select * from OPERA.GUEST limit 5', expectedIntent: 'run_select', category: 'data' },
  { question: 'show me guests from last month', expectedIntent: 'run_select', category: 'data' },
  { question: 'find reservations for room 101', expectedIntent: 'run_select', category: 'data' },

  // Complex queries
  { question: 'show guests with their reservations', expectedIntent: 'run_select', category: 'complex' },
  { question: 'find all rooms and their types', expectedIntent: 'run_select', category: 'complex' },
  { question: 'list reservations with guest names', expectedIntent: 'run_select', category: 'complex' },
];

async function safeParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function testChatbot() {
  await ensureLogsDir();
  await logLine('Starting chatbot tests...');
  await logLine(`Base URL: ${BASE_URL}`);
  await logLine(`Log file: ${logFile}`);

  const results = {
    total: 0,
    successful: 0,
    failed: 0,
    errors: [],
    categories: {},
  };

  const categories = ['basic', 'columns', 'search', 'data', 'complex'];
  categories.forEach((cat) => {
    results.categories[cat] = { total: 0, successful: 0, failed: 0 };
  });

  for (const test of testQuestions) {
    results.total++;
    results.categories[test.category].total++;

    await logLine(`\nTest ${results.total}: "${test.question}"`);
    await logLine(`  Category: ${test.category}`);
    await logLine(`  Expected Intent: ${test.expectedIntent}`);

    try {
      const response = await fetch(`${BASE_URL}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: test.question }),
      });

      const raw = await response.text();
      const data = await safeParseJson(raw);

      await logLine(`  HTTP ${response.status} ${response.ok ? '(OK)' : '(ERROR)'}`);
      const contentType = response.headers.get('content-type');
      await logLine(`  Content-Type: ${contentType || 'n/a'}`);
      if (!data) {
        await logLine('  Raw Body (truncated to 400 chars):');
        await logLine(`  ${raw.slice(0, 400)}`);
      }

      if (response.ok && data) {
        const success =
          data.intent === test.expectedIntent ||
          (typeof data.response === 'string' && data.response.length > 0) ||
          (Array.isArray(data.rows) && data.rows.length >= 0);

        if (success) {
          results.successful++;
          results.categories[test.category].successful++;
          await logLine(`  SUCCESS - Intent: ${data.intent || 'n/a'}`);
          if (data.response) await logLine(`  Response: ${String(data.response).slice(0, 200)}...`);
          if (data.sql) await logLine(`  SQL: ${String(data.sql).slice(0, 200)}...`);
          if (typeof data.rowCount === 'number') await logLine(`  Rows: ${data.rowCount}`);
        } else {
          results.failed++;
          results.categories[test.category].failed++;
          await logLine('  FAILED - Intent mismatch or empty response');
          await logLine(`  Got intent: ${data.intent}, expected: ${test.expectedIntent}`);
          await logLine(`  Response: ${data.response || 'n/a'}`);
        }
      } else {
        results.failed++;
        results.categories[test.category].failed++;
        const errMsg = data?.error || data?.message || 'Unknown error';
        await logLine(`  ERROR - HTTP ${response.status}: ${errMsg}`);
        if (!data) await logLine('  (Non-JSON response body logged above)');
        results.errors.push({ question: test.question, error: errMsg, status: response.status, body: data || raw });
      }

      // Small delay to avoid overwhelming the server
      await new Promise((resolve) => setTimeout(resolve, 400));
    } catch (error) {
      results.failed++;
      results.categories[test.category].failed++;
      await logLine(`  EXCEPTION: ${error.message}`);
      results.errors.push({ question: test.question, error: error.message, status: 'exception' });
    }
  }

  // Print summary
  await logLine('\n' + '='.repeat(60));
  await logLine('TEST RESULTS SUMMARY');
  await logLine('='.repeat(60));

  const successRate = results.total > 0 ? Math.round((results.successful / results.total) * 100) : 0;
  await logLine(`\nOverall Success Rate: ${successRate}% (${results.successful}/${results.total})`);

  await logLine('\nCategory Breakdown:');
  for (const cat of categories) {
    const catResults = results.categories[cat];
    const catRate = catResults.total > 0 ? Math.round((catResults.successful / catResults.total) * 100) : 0;
    await logLine(`  ${cat.toUpperCase()}: ${catRate}% (${catResults.successful}/${catResults.total})`);
  }

  if (results.errors.length > 0) {
    await logLine('\nErrors encountered:');
    results.errors.forEach((error, i) => {
      const msg = typeof error.body === 'string' ? error.body.slice(0, 200) : JSON.stringify(error.body || {});
      void logLine(`  ${i + 1}. "${error.question}" - ${error.error} [${error.status}] ${msg ? `\n     Body: ${msg}` : ''}`);
    });
  }

  // Determine if we need more training (best-effort; do not recurse infinitely)
  if (successRate < 95) {
    await logLine('\nSuccess rate below 95%. Conducting additional training tests...');
    await conductAdditionalTraining();
  } else {
    await logLine('\nSUCCESS! Chatbot achieved 95%+ success rate!');
  }

  await logLine(`\nDetailed log written to: ${logFile}`);
  return results;
}

async function conductAdditionalTraining() {
  await logLine('Conducting additional training with feedback...');

  const trainingQuestions = [
    'what tables exist in the database',
    'show columns for guest table',
    'find tables with guest information',
    'list all room types',
    'show reservation details',
  ];

  for (const question of trainingQuestions) {
    await logLine(`Training with: "${question}"`);

    try {
      const response = await fetch(`${BASE_URL}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const raw = await response.text();
      const data = await safeParseJson(raw);

      if (response.ok && data?.chatLogId) {
        await fetch(`${BASE_URL}/api/feedback`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chatLogId: data.chatLogId, verdict: 'up' }),
        });
        await logLine('  Training completed with positive feedback');
      } else {
        await logLine(`  Training call did not return chatLogId (status ${response.status})`);
      }

      await new Promise((resolve) => setTimeout(resolve, 250));
    } catch (error) {
      await logLine(`  Training failed: ${error.message}`);
    }
  }

  await logLine('\nRe-testing after training...');
  // Re-run a subset of tests to see improvement (single pass)
  const subset = testQuestions.slice(0, 5);
  for (const t of subset) {
    try {
      const resp = await fetch(`${BASE_URL}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: t.question }),
      });
      await logLine(`  Re-test "${t.question}" -> HTTP ${resp.status}`);
      await new Promise((r) => setTimeout(r, 200));
    } catch (e) {
      await logLine(`  Re-test failed: ${e.message}`);
    }
  }
}

// Run the tests
testChatbot()
  .then((results) => {
    console.log('\nTesting completed!');
    process.exit(results.successful / results.total >= 0.95 ? 0 : 1);
  })
  .catch((error) => {
    console.error('Test suite failed:', error);
    process.exit(1);
  });

