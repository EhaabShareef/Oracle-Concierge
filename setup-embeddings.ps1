# Setup script for Ollama embeddings
# This script helps install the optimal embedding model

Write-Host "🚀 Ollama Embedding Model Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Ollama is installed
try {
    $ollamaPath = Get-Command ollama -ErrorAction Stop
    Write-Host "✅ Ollama found at: $($ollamaPath.Source)" -ForegroundColor Green
    Write-Host ""
}
catch {
    Write-Host "❌ Ollama not found in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Ollama from: https://ollama.ai" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

Write-Host "📥 Installing optimal embedding model..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Model: nomic-embed-text (recommended for embeddings)" -ForegroundColor Cyan
Write-Host "Size: ~274MB" -ForegroundColor Gray
Write-Host ""

# Try to pull the model
Write-Host "Running: ollama pull nomic-embed-text" -ForegroundColor Gray
Write-Host ""

try {
    & ollama pull nomic-embed-text
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Successfully installed nomic-embed-text!" -ForegroundColor Green
        Write-Host ""
        Write-Host "📝 Next steps:" -ForegroundColor Cyan
        Write-Host "   1. Update your .env file: LLM_EMBED_MODEL=nomic-embed-text" -ForegroundColor Gray
        Write-Host "   2. Restart your application" -ForegroundColor Gray
        Write-Host "   3. Vector search will now work faster!" -ForegroundColor Gray
        Write-Host ""
    }
    else {
        Write-Host ""
        Write-Host "⚠️  Installation had issues. Error code: $LASTEXITCODE" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "You can also try manually:" -ForegroundColor Gray
        Write-Host "   ollama pull nomic-embed-text" -ForegroundColor White
        Write-Host ""
    }
}
catch {
    Write-Host ""
    Write-Host "❌ Failed to install: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Troubleshooting:" -ForegroundColor Yellow
    Write-Host "   1. Make sure Ollama service is running" -ForegroundColor Gray
    Write-Host "   2. Check your internet connection" -ForegroundColor Gray
    Write-Host "   3. Try running as administrator" -ForegroundColor Gray
    Write-Host ""
}

Write-Host "💡 Alternative: Use existing model" -ForegroundColor Cyan
Write-Host "   If installation fails, you can keep using llama3.1:8b for embeddings" -ForegroundColor Gray
Write-Host "   It works now, just slower than a dedicated embedding model" -ForegroundColor Gray
Write-Host ""
