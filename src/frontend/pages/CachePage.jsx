import React, { useState, useEffect } from 'react';
import { Database, Layers, TrendingUp, Table, Link2, Activity, BarChart3, Zap, Server } from 'lucide-react';

const CachePage = () => {
  const [cacheData, setCacheData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCacheData();
    const interval = setInterval(fetchCacheData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchCacheData = async () => {
    try {
      const response = await fetch('/api/cache/stats');
      if (response.ok) {
        const data = await response.json();
        setCacheData(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cache data:', error);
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

  const tablesBySchema = cacheData?.tablesBySchema || {};
  const totalTables = cacheData?.totalTables || 0;
  const cachedTables = cacheData?.cachedTables || 0;

  return (
    <div className="space-y-6 p-6 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Database Cache</h1>
          <p className="text-neutral-400 mt-1">Indexed Tables & Relationships</p>
        </div>
        <button 
          onClick={fetchCacheData}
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
            <Table className="h-5 w-5 text-blue-400" />
            <TrendingUp className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{totalTables}</div>
          <div className="text-sm text-neutral-400">Total Tables</div>
          <div className="text-xs text-blue-400 mt-2">OPERA Schema</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Database className="h-5 w-5 text-green-400" />
            <Zap className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{cachedTables}</div>
          <div className="text-sm text-neutral-400">Cached Tables</div>
          <div className="text-xs text-green-400 mt-2">{totalTables > 0 ? Math.round((cachedTables/totalTables)*100) : 0}% cached</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Link2 className="h-5 w-5 text-purple-400" />
            <Activity className="h-4 w-4 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{cacheData?.totalColumns || 0}</div>
          <div className="text-sm text-neutral-400">Total Columns</div>
          <div className="text-xs text-purple-400 mt-2">Indexed</div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center justify-between mb-2">
            <Server className="h-5 w-5 text-cyan-400" />
            <BarChart3 className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-foreground">{Object.keys(tablesBySchema).length}</div>
          <div className="text-sm text-neutral-400">Schemas</div>
          <div className="text-xs text-cyan-400 mt-2">Active</div>
        </div>
      </div>

      {/* Tables by Schema */}
      <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="h-5 w-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-foreground">Tables by Schema</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(tablesBySchema).map(([schema, count]) => (
            <div key={schema} className="p-4 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-foreground dark:text-neutral-200 truncate">{schema}</div>
                <div className="text-xs px-2 py-1 bg-blue-500/10 rounded text-blue-400">{count}</div>
              </div>
              <div className="w-full h-2 bg-neutral-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                  style={{ width: `${Math.min(100, (count / totalTables) * 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cache Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-yellow-400" />
            <h3 className="text-lg font-semibold text-foreground">Cache Performance</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Hit Rate</span>
              <span className="text-lg font-bold text-green-400">{cacheData?.hitRate || 0}%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Miss Rate</span>
              <span className="text-lg font-bold text-red-400">{100 - (cacheData?.hitRate || 0)}%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Cache Size</span>
              <span className="text-lg font-bold text-blue-400">{cacheData?.cacheSize || '0 MB'}</span>
            </div>
          </div>
        </div>

        <div className="bg-card dark:bg-neutral-800 p-6 rounded-lg border border-border dark:border-neutral-700">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-green-400" />
            <h3 className="text-lg font-semibold text-foreground">Query Statistics</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Total Queries</span>
              <span className="text-lg font-bold text-foreground dark:text-neutral-200">{cacheData?.totalQueries || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Cached Queries</span>
              <span className="text-lg font-bold text-green-400">{cacheData?.cachedQueries || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 dark:bg-neutral-900/50 rounded-lg">
              <span className="text-sm text-neutral-400">Avg Response Time</span>
              <span className="text-lg font-bold text-blue-400">{cacheData?.avgResponseTime || 0}ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CachePage;

