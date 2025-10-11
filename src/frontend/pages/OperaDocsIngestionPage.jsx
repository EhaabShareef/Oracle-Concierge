import React, { useState, useEffect } from 'react';
import { Book, Download, Play, Pause, CheckCircle, AlertCircle, RefreshCw, FileText, TrendingUp, Folder, Clock, Database, Zap, Activity, BarChart3, Settings, Share2 } from 'lucide-react';

const OperaDocsIngestionPage = () => {
  const [status, setStatus] = useState(null);
  const [isIngesting, setIsIngesting] = useState(false);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState('');
  const [filesProcessed, setFilesProcessed] = useState(0);
  const [totalFiles, setTotalFiles] = useState(0);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000); // Poll every 2 seconds for real-time updates
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/opera-docs/manual/status');
      const data = await response.json();
      setStatus(data);
      
      // Calculate progress
      if (data.totalFiles && data.processedFiles) {
        const progressPercent = Math.round((data.processedFiles / data.totalFiles) * 100);
        setProgress(progressPercent);
        setFilesProcessed(data.processedFiles);
        setTotalFiles(data.totalFiles);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching status:', error);
      setLoading(false);
    }
  };

  const startIngestion = async () => {
    try {
      setIsIngesting(true);
      addLog('Starting OPERA documentation ingestion...');
      addLog('Processing files from data/opera-docs-input/_Grouped/');
      
      const response = await fetch('/api/opera-docs/manual/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();
      
      if (data.success) {
        addLog('Ingestion started successfully!');
        addLog(`Input directory: ${data.inputDir}`);
        addLog(`Output directory: ${data.outputDir}`);
      } else {
        addLog('Failed to start ingestion: ' + (data.error || 'Unknown error'));
      }
      
      setIsIngesting(false);
      fetchStatus();
    } catch (error) {
      addLog('Error: ' + error.message);
      setIsIngesting(false);
    }
  };

  const addLog = (message) => {
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message
    }]);
  };

  const ProgressCircle = ({ progress, total, label, size = 60, color = "black" }) => {
    const circumference = 2 * Math.PI * (size / 2 - 5);
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / total) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="progress-circle" style={{ width: size, height: size }}>
          <svg width={size} height={size}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 5}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-200"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 5}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className={`text-${color}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="progress-text">
            <div className="text-center">
              <div className="text-lg font-bold text-white">{progress}%</div>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-2">{label}</div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <RefreshCw className="w-8 h-8 animate-spin text-black" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-black">OPERA Docs Ingestion</h1>
            <p className="text-gray-600 mt-1">Process OPERA documentation files into RAG corpus</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={fetchStatus} 
              className="btn-ghost flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Progress Overview - Compact Dark Card */}
        <div className="bg-neutral-800 p-6 col-span-2 row-span-1 rounded-lg">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-white">Ingestion Progress</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <BarChart3 className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mb-6">
            <div className="flex flex-col justify-center">
              <div className="text-3xl font-bold text-white mb-1">{filesProcessed}</div>
              <div className="text-sm text-white/70">Files processed</div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-3xl font-bold text-white mb-1">{totalFiles}</div>
              <div className="text-sm text-white/70">Total files</div>
            </div>
          </div>

          <div className="flex items-center justify-between w-full">
            <ProgressCircle progress={progress} total={100} label="Progress" size={80} color="white" />
            <ProgressCircle progress={status?.successRate || 0} total={100} label="Success Rate" size={80} color="white" />
            <ProgressCircle progress={status?.embeddingProgress || 0} total={100} label="Embeddings" size={80} color="white" />
          </div>
        </div>

        {/* File Processing Status */}
        <div className="glass-card p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">File Processing</h3>
            <div className="flex items-center space-x-2">
              <label className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  checked={true}
                  className="rounded"
                />
                <span>Auto-refresh</span>
              </label>
              <div className="flex space-x-1">
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <BarChart3 className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Activity className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {/* Current File */}
            {currentFile && (
              <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Processing:</span>
                <span className="text-sm text-blue-700 truncate">{currentFile}</span>
              </div>
            )}

            {/* File Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium text-sm">Processed</span>
                </div>
                <div className="text-2xl font-bold text-green-600">{filesProcessed}</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-sm">Remaining</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">{totalFiles - filesProcessed}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Control Panel</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={startIngestion}
                disabled={isIngesting || status?.inProgress}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isIngesting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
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
                className="btn-ghost flex items-center space-x-2"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Refresh</span>
              </button>
            </div>

            {status?.lastUpdated && (
              <p className="text-sm text-gray-600">
                Last updated: {new Date(status.lastUpdated).toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Statistics</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <TrendingUp className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Files:</span>
              <span className="font-medium">{totalFiles}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Processed:</span>
              <span className="font-medium text-green-600">{filesProcessed}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Success Rate:</span>
              <span className="font-medium">{status?.successRate || 0}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Embeddings:</span>
              <span className="font-medium">{status?.embeddingProgress || 0}%</span>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        <div className="glass-card p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Activity Log</h3>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                <Share2 className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
            {logs.length === 0 ? (
              <p className="text-gray-500">No activity yet. Start ingestion to see logs.</p>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="mb-2 flex items-start space-x-2">
                  <span className="text-gray-400 text-xs mt-1">[{log.timestamp}]</span>
                  <span className="flex-1">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Information Panel */}
        <div className="glass-card p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">
                About OPERA Docs Ingestion
              </h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>
                  This process processes your local OPERA documentation files and:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Copies files</strong> to the RAG corpus directory</li>
                  <li><strong>Generates embeddings</strong> for vector search</li>
                  <li><strong>Applies priority boosting</strong> (highest for docs)</li>
                  <li><strong>Enables both</strong> file-based and vector search</li>
                </ul>
                <p className="mt-3">
                  <strong>Files processed:</strong> {totalFiles} OPERA documentation files
                </p>
                <p className="mt-2">
                  <strong>Duration:</strong> Ingestion typically takes 5-15 minutes depending on file count.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperaDocsIngestionPage;
