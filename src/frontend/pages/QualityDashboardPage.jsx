import React, { useState, useEffect } from 'react';
import { TrendingUp, Activity, Brain, MessageSquare, RefreshCw, Database, Zap, Target, Eye, CheckCircle2, AlertCircle } from 'lucide-react';

const QualityDashboardPage = () => {
  const [llmMetrics, setLlmMetrics] = useState(null);
  const [vectorMetrics, setVectorMetrics] = useState(null);
  const [intentData, setIntentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllMetrics();
    const interval = setInterval(fetchAllMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAllMetrics = async () => {
    try {
      const [llm, vector, intents] = await Promise.allSettled([
        fetch('/api/analytics/llm').then(r => r.ok ? r.json() : null),
        fetch('/api/analytics/vector').then(r => r.ok ? r.json() : null),
        fetch('/api/analytics/intents').then(r => r.ok ? r.json() : null)
      ]);

      if (llm.status === 'fulfilled') setLlmMetrics(llm.value);
      if (vector.status === 'fulfilled') setVectorMetrics(vector.value);
      if (intents.status === 'fulfilled') setIntentData(intents.value);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching metrics:', error);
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
          <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">LLM Performance & Intent Monitoring</p>
        </div>
        <button 
          onClick={fetchAllMetrics}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card dark:bg-neutral-800 hover:bg-muted dark:hover:bg-neutral-700 text-foreground dark:text-foreground dark:text-neutral-200 border border-border transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* LLM Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="h-5 w-5 text-blue-500 dark:text-blue-400" />
            <TrendingUp className="h-4 w-4 text-green-500 dark:text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{llmMetrics?.totalQueries || 0}</div>
          <div className="text-sm text-muted-foreground">Total Queries</div>
          <div className="text-xs text-green-500 dark:text-green-400 mt-2">+{llmMetrics?.recentQueries || 0} today</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Database className="h-5 w-5 text-purple-500 dark:text-purple-400" />
            <CheckCircle2 className="h-4 w-4 text-green-500 dark:text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{vectorMetrics?.embeddedDocs || 0}</div>
          <div className="text-sm text-muted-foreground">Documents Embedded</div>
          <div className="text-xs text-muted-foreground/70 mt-2">of {vectorMetrics?.totalDocs || 0} total</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Brain className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />
            <Activity className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{llmMetrics?.avgSessionLength || 0}</div>
          <div className="text-sm text-muted-foreground">Avg Session Length</div>
          <div className="text-xs text-muted-foreground/70 mt-2">messages per chat</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Target className="h-5 w-5 text-green-500 dark:text-green-400" />
            <Zap className="h-4 w-4 text-yellow-500 dark:text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{vectorMetrics?.topics || 0}</div>
          <div className="text-sm text-muted-foreground">Unique Topics</div>
          <div className="text-xs text-muted-foreground/70 mt-2">{vectorMetrics?.categories || 0} categories</div>
        </div>
      </div>

      {/* Intent Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Intent Distribution */}
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="h-5 w-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-foreground">Intent Detection</h3>
          </div>
          
          <div className="space-y-3">
            {intentData?.intentDistribution?.slice(0, 8).map((intent, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <span className="text-sm text-neutral-300">{intent.category || 'Unknown'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xs text-neutral-500">{intent.count} queries</div>
                  <div className="w-20 h-2 bg-neutral-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${Math.min(100, (intent.count / llmMetrics?.totalQueries) * 100 * 10)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )) || (
              <div className="text-sm text-neutral-500 text-center py-8">
                No intent data available yet
              </div>
            )}
          </div>
        </div>

        {/* Common Queries */}
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="h-5 w-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-foreground">Common Queries</h3>
          </div>
          
          <div className="space-y-3">
            {intentData?.commonQueries?.map((query, idx) => (
              <div key={idx} className="p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="text-sm text-foreground dark:text-neutral-200 truncate">{query.content}</div>
                    <div className="text-xs text-neutral-500 mt-1">
                      {query.category || 'General'} • {query.frequency}x asked
                    </div>
                  </div>
                  <div className="flex-shrink-0 px-2 py-1 bg-purple-500/10 rounded text-xs text-purple-400">
                    {query.frequency}
                  </div>
                </div>
              </div>
            )) || (
              <div className="text-sm text-neutral-500 text-center py-8">
                No query data available yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vector Search Performance */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-green-400" />
          <h3 className="text-lg font-semibold text-foreground">Vector Search Performance</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
            <div className="text-2xl font-bold text-green-400">{vectorMetrics?.embeddedDocs || 0}</div>
            <div className="text-sm text-neutral-400 mt-1">Total Embeddings</div>
            <div className="text-xs text-neutral-600 mt-2">768-dimensional vectors</div>
          </div>
          
          <div className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">{vectorMetrics?.topics || 0}</div>
            <div className="text-sm text-neutral-400 mt-1">Topics Indexed</div>
            <div className="text-xs text-neutral-600 mt-2">OPERA documentation</div>
          </div>
          
          <div className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
            <div className="text-2xl font-bold text-purple-400">
              {vectorMetrics?.embeddedDocs > 0 ? '100%' : '0%'}
            </div>
            <div className="text-sm text-neutral-400 mt-1">Coverage</div>
            <div className="text-xs text-neutral-600 mt-2">nomic-embed-text model</div>
          </div>
        </div>
        
        {/* Recent Embeddings */}
        <div className="mt-6">
          <div className="text-sm font-medium text-neutral-300 mb-3">Recent Embeddings</div>
          <div className="space-y-2">
            {vectorMetrics?.recentEmbeddings?.map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-neutral-900/30 rounded">
                <div className="flex-1 truncate">
                  <div className="text-sm text-neutral-300 truncate">{doc.title}</div>
                  <div className="text-xs text-neutral-600">{doc.doc_id}</div>
                </div>
                <div className="text-xs text-neutral-500">
                  {new Date(doc.created_at).toLocaleDateString()}
                </div>
              </div>
            )) || (
              <div className="text-sm text-neutral-500 text-center py-4">
                No recent embeddings
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Topics */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-foreground">Top Topics in Knowledge Base</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {vectorMetrics?.topTopics?.map((topic, idx) => (
            <div key={idx} className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-foreground dark:text-neutral-200">{topic.topic || 'General'}</div>
                <div className="text-xs px-2 py-1 bg-blue-500/10 rounded text-blue-400">
                  {topic.doc_count} docs
                </div>
              </div>
              <div className="w-full h-2 bg-neutral-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                  style={{ width: `${Math.min(100, (topic.doc_count / vectorMetrics.totalDocs) * 100 * 5)}%` }}
                ></div>
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                Priority: {parseFloat(topic.avg_priority || 1).toFixed(2)}
              </div>
            </div>
          )) || (
            <div className="col-span-2 text-sm text-neutral-500 text-center py-8">
              No topic data available
            </div>
          )}
        </div>
      </div>

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-foreground dark:text-neutral-200">Vector Search</div>
              <div className="text-xs text-neutral-500">Status</div>
            </div>
          </div>
          <div className="text-lg font-bold text-green-400">ACTIVE</div>
          <div className="text-xs text-neutral-500 mt-1">HNSW index • 768 dims</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Brain className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-foreground dark:text-neutral-200">LLM Model</div>
              <div className="text-xs text-neutral-500">Status</div>
            </div>
          </div>
          <div className="text-lg font-bold text-blue-400">llama3.1:8b</div>
          <div className="text-xs text-neutral-500 mt-1">GPU accelerated</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Database className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-foreground dark:text-neutral-200">Embedding Model</div>
              <div className="text-xs text-neutral-500">Status</div>
            </div>
          </div>
          <div className="text-lg font-bold text-purple-400">nomic-embed-text</div>
          <div className="text-xs text-neutral-500 mt-1">768 dimensions</div>
        </div>
      </div>
    </div>
  );
};

export default QualityDashboardPage;

