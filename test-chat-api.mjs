#!/usr/bin/env node

import fetch from 'node-fetch';

async function testChatAPI() {
  try {
    console.log('🧪 Testing Chat API...\n');
    
    const response = await fetch('http://localhost:8080/api/chat-llm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: 'How can I get the arrival guests report?'
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    console.log('✅ API Response received!');
    console.log('\n📋 Response details:');
    console.log(`  Message: ${data.message?.substring(0, 200)}...`);
    console.log(`  Tool calls: ${data.toolCalls?.length || 0}`);
    console.log(`  Tool results: ${data.toolResults?.length || 0}`);
    console.log(`  Session ID: ${data.sessionId}`);
    
    if (data.toolResults && data.toolResults.length > 0) {
      console.log('\n🔧 Tool Results:');
      data.toolResults.forEach((result, i) => {
        console.log(`  ${i+1}. ${result.tool}: ${result.success ? '✅ Success' : '❌ Failed'}`);
        if (result.result?.error) {
          console.log(`     Error: ${result.result.error}`);
        }
      });
    }
    
    if (data.sql) {
      console.log(`\n📊 SQL Generated: ${data.sql}`);
      console.log(`   Rows: ${data.rowCount || 0}`);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testChatAPI();
