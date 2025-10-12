import React, { useState, useEffect } from 'react';
import { Database, Layers, TrendingUp, Search, BookOpen, FileText, Zap, Activity, CheckCircle2, FolderTree } from 'lucide-react';

const KnowledgeBasePage = () => {
  const [vectorData, setVectorData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVectorData();
    const interval = setInterval(fetchVectorData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchVectorData = async () => {
    try {
      const response = await fetch('/api/analytics/vector');
      if (response.ok) {
        const data = await response.json();
        setVectorData(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching vector data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Activity className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Knowledge Base</h1>
          <p className="text-neutral-400 mt-1">Vector Database & Document Corpus</p>
        </div>
        <button 
          onClick={fetchVectorData}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-foreground dark:text-neutral-200 transition-colors"
        >
          <Activity className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Database className="h-5 w-5 text-blue-400" />
            <TrendingUp className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{vectorData?.totalDocs || 0}</div>
          <div className="text-sm text-neutral-400">Total Documents</div>
          <div className="text-xs text-green-400 mt-2">OPERA Knowledge Base</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Zap className="h-5 w-5 text-purple-400" />
            <CheckCircle2 className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{vectorData?.embeddedDocs || 0}</div>
          <div className="text-sm text-neutral-400">Embeddings Generated</div>
          <div className="text-xs text-purple-400 mt-2">768 dimensions each</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <FolderTree className="h-5 w-5 text-cyan-400" />
            <BookOpen className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{vectorData?.topics || 0}</div>
          <div className="text-sm text-neutral-400">Topics</div>
          <div className="text-xs text-cyan-400 mt-2">{vectorData?.categories || 0} categories</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Search className="h-5 w-5 text-green-400" />
            <Activity className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">HNSW</div>
          <div className="text-sm text-neutral-400">Index Type</div>
          <div className="text-xs text-green-400 mt-2">Fast similarity search</div>
        </div>
      </div>

      {/* Vector Storage Details */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-foreground">Vector Storage Configuration</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Database Type</span>
              <span className="text-sm font-medium text-foreground dark:text-neutral-200">PostgreSQL 16.4</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Extension</span>
              <span className="text-sm font-medium text-foreground dark:text-neutral-200">pgvector 0.8.1</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Schema</span>
              <span className="text-sm font-medium text-foreground dark:text-neutral-200">rag</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Table</span>
              <span className="text-sm font-medium text-foreground dark:text-neutral-200">rag.documents</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Vector Dimensions</span>
              <span className="text-sm font-medium text-purple-400">768</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Index Type</span>
              <span className="text-sm font-medium text-green-400">HNSW</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Distance Metric</span>
              <span className="text-sm font-medium text-foreground dark:text-neutral-200">Cosine Similarity</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Embedding Model</span>
              <span className="text-sm font-medium text-blue-400">nomic-embed-text</span>
            </div>
          </div>
        </div>
      </div>

      {/* Document Priority Distribution */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="h-5 w-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-foreground">Topic Distribution & Priorities</h3>
        </div>
        
        <div className="space-y-2">
          {vectorData?.topTopics?.map((topic, idx) => {
            const percentage = (topic.doc_count / vectorData.totalDocs) * 100;
            const priority = parseFloat(topic.avg_priority || 1);
            
            return (
              <div key={idx} className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      priority >= 0.8 ? 'bg-red-500' :
                      priority >= 0.5 ? 'bg-yellow-500' :
                      priority >= 0.3 ? 'bg-blue-500' :
                      'bg-gray-500'
                    }`}></div>
                    <span className="text-sm font-medium text-foreground dark:text-neutral-200">{topic.topic || 'General'}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-neutral-500">{topic.doc_count} docs ({percentage.toFixed(1)}%)</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      priority >= 0.8 ? 'bg-red-500/10 text-red-400' :
                      priority >= 0.5 ? 'bg-yellow-500/10 text-yellow-400' :
                      priority >= 0.3 ? 'bg-blue-500/10 text-blue-400' :
                      'bg-gray-500/10 text-gray-400'
                    }`}>
                      Priority: {priority.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 bg-neutral-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      priority >= 0.8 ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                      priority >= 0.5 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                      priority >= 0.3 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                      'bg-gradient-to-r from-gray-500 to-gray-600'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          }) || (
            <div className="text-sm text-neutral-500 text-center py-8">
              No topic data available
            </div>
          )}
        </div>
        
        {/* Priority Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>High Priority (≥0.8)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Medium (0.5-0.8)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Normal (0.3-0.5)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-500"></div>
            <span>Low (&lt;0.3)</span>
          </div>
        </div>
      </div>

      {/* Recent Documents */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="h-5 w-5 text-green-400" />
          <h3 className="text-lg font-semibold text-foreground">Recently Indexed Documents</h3>
        </div>
        
        <div className="space-y-2">
          {vectorData?.recentEmbeddings?.map((doc, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg hover:bg-neutral-900/70 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground dark:text-neutral-200 truncate">{doc.title}</div>
                <div className="text-xs text-neutral-500 mt-1 truncate">{doc.doc_id}</div>
              </div>
              <div className="flex-shrink-0 ml-4">
                <div className="text-xs text-neutral-500">{new Date(doc.created_at).toLocaleDateString()}</div>
              </div>
            </div>
          )) || (
            <div className="text-sm text-neutral-500 text-center py-8">
              No documents found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBasePage;

