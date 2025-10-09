import React, { useState, useEffect } from 'react';
import { Book, Download, Play, Pause, CheckCircle, AlertCircle, RefreshCw, FileText, TrendingUp } from 'lucide-react';

const DocumentationLearningPage = () => {
  const [status, setStatus] = useState(null);
  const [isIngesting, setIsIngesting] = useState(false);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/opera-docs/status');
      const data = await response.json();
      setStatus(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching status:', error);
      setLoading(false);
    }
  };

  const startIngestion = async () => {
    try {
      setIsIngesting(true);
      addLog('🚀 Starting OPERA documentation ingestion...');
      
      const response = await fetch('/api/opera-docs/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          maxPages: 500,
          maxDepth: 5,
          delayMs: 1000,
          resumeFromProgress: true
        })
      });

      const data = await response.json();
      
      if (data.success) {
        addLog('✅ Ingestion completed successfully!');
        setStats(data.stats);
      } else {
        addLog('❌ Ingestion failed: ' + (data.error || 'Unknown error'));
      }
      
      setIsIngesting(false);
      fetchStatus();
    } catch (error) {
      addLog('❌ Error: ' + error.message);
      setIsIngesting(false);
    }
  };

  const addLog = (message) => {
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message
    }]);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-3">
            <Book className="w-8 h-8 text-primary" />
            <span>OPERA Documentation Learning</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Ingest Oracle OPERA user guide to enhance LLM understanding of workflows and business processes
          </p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="text-2xl font-bold mt-1">
                {status?.inProgress ? 'In Progress' : 'Ready'}
              </p>
            </div>
            {status?.inProgress ? (
              <RefreshCw className="w-8 h-8 text-primary animate-spin" />
            ) : (
              <CheckCircle className="w-8 h-8 text-green-500" />
            )}
          </div>
        </div>

        <div className="bg-card border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pages Crawled</p>
              <p className="text-2xl font-bold mt-1">{status?.totalPages || 0}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-card border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Docs Generated</p>
              <p className="text-2xl font-bold mt-1">{status?.generatedDocs || 0}</p>
            </div>
            <Download className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-card border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Queue Size</p>
              <p className="text-2xl font-bold mt-1">{status?.queueSize || 0}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Control Panel</h2>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={startIngestion}
              disabled={isIngesting || status?.inProgress}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isIngesting ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Ingesting...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Start Ingestion</span>
                </>
              )}
            </button>

            <button
              onClick={fetchStatus}
              className="px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 flex items-center space-x-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Refresh Status</span>
            </button>
          </div>

          {status?.lastUpdated && (
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date(status.lastUpdated).toLocaleString()}
            </p>
          )}
        </div>
      </div>

      {/* Statistics (if available) */}
      {stats && (
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Ingestion Results</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Total Pages</p>
              <p className="text-3xl font-bold text-primary">{stats.pages}</p>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Sections</p>
              <p className="text-3xl font-bold text-blue-500">{stats.sections}</p>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Workflows</p>
              <p className="text-3xl font-bold text-purple-500">{stats.workflows}</p>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground">Concepts</p>
              <p className="text-3xl font-bold text-orange-500">{stats.concepts}</p>
            </div>
          </div>
        </div>
      )}

      {/* Activity Log */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Activity Log</h2>
        
        <div className="bg-muted rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
          {logs.length === 0 ? (
            <p className="text-muted-foreground">No activity yet. Start ingestion to see logs.</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="mb-2">
                <span className="text-muted-foreground">[{log.timestamp}]</span>{' '}
                <span>{log.message}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Information Panel */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              About OPERA Documentation Learning
            </h3>
            <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
              <p>
                This process crawls the Oracle OPERA 5.04.03 user guide documentation and extracts:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Workflows</strong>: Step-by-step procedures for common tasks</li>
                <li><strong>Business Concepts</strong>: OPERA-specific terminology and definitions</li>
                <li><strong>User Interactions</strong>: How users should interact with the system</li>
                <li><strong>Best Practices</strong>: Recommended approaches for various operations</li>
              </ul>
              <p className="mt-3">
                <strong>Benefits:</strong> The LLM will better understand OPERA workflows, provide more accurate 
                guidance, and use proper OPERA terminology when helping users.
              </p>
              <p className="mt-2">
                <strong>Duration:</strong> Full ingestion may take 10-30 minutes depending on documentation size. 
                Progress is saved automatically and can be resumed if interrupted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationLearningPage;
