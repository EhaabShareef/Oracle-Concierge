console.log('🔍 Checking Ollama GPU Configuration\n');

async function checkGPU() {
  try {
    // Check if Ollama is using GPU
    console.log('1️⃣  Checking Ollama Process');
    console.log('-'.repeat(80));
    
    const response = await fetch('http://localhost:11434/api/ps');
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Ollama is running');
      console.log(`   Active models: ${data.models?.length || 0}\n`);
    }
    
    // Test generation to see GPU usage
    console.log('2️⃣  Testing Model Execution');
    console.log('-'.repeat(80));
    console.log('   Generating test embedding...');
    
    const startTime = Date.now();
    const embedResponse = await fetch('http://localhost:11434/api/embeddings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'nomic-embed-text',
        prompt: 'Test GPU performance for OPERA hotel reservations'
      })
    });
    
    const embedData = await embedResponse.json();
    const duration = Date.now() - startTime;
    
    console.log(`✅ Embedding generated in ${duration}ms`);
    console.log(`   Dimensions: ${embedData.embedding?.length || 0}`);
    
    if (duration < 100) {
      console.log('   ⚡ Very fast! Likely using GPU\n');
    } else if (duration < 500) {
      console.log('   ✅ Good speed (could be GPU or fast CPU)\n');
    } else {
      console.log('   ⚠️  Slower than expected (likely CPU only)\n');
    }
    
    console.log('3️⃣  Checking System GPU');
    console.log('-'.repeat(80));
    console.log('   Run this PowerShell command to check GPU:');
    console.log('   Get-WmiObject Win32_VideoController | Select-Object Name, DriverVersion\n');
    
    console.log('4️⃣  Ollama GPU Information');
    console.log('-'.repeat(80));
    console.log('   Ollama automatically uses GPU if available (NVIDIA CUDA or AMD ROCm)');
    console.log('   To verify GPU usage, check:');
    console.log('   - NVIDIA: nvidia-smi (in separate terminal)');
    console.log('   - AMD: rocm-smi');
    console.log('   - Task Manager > Performance > GPU\n');
    
    console.log('💡 Tips:');
    console.log('   - Ollama uses GPU by default if NVIDIA CUDA is available');
    console.log('   - For AMD: Set environment variable HIP_VISIBLE_DEVICES');
    console.log('   - Restart Ollama service after GPU driver updates\n');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

checkGPU();

