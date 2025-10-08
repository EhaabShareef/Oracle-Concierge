import React, { useState, useEffect } from 'react'
import { Database, RefreshCw, CheckCircle, XCircle, Clock, Info, BarChart3, AlertCircle } from 'lucide-react'

const CachePage = () => {
  const [cacheStatus, setCacheStatus] = useState({
    loaded: false,
    lastRefresh: null,
    tableCount: 0,
    columnCount: 0,
    relationshipCount: 0,
    synonymCount: 0
  })
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [refreshHistory, setRefreshHistory] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCacheStatus()
  }, [])

  const fetchCacheStatus = async () => {
    try {
      const response = await fetch('/api/cache/status')
      if (response.ok) {
        const data = await response.json()
        setCacheStatus(data)
        setError(null)
      } else {
        setError('Failed to fetch cache status')
      }
    } catch (err) {
      setError('Error connecting to server')
      console.error('Cache status error:', err)
    }
  }

  const handleRefreshCache = async () => {
    setIsRefreshing(true)
    setError(null)
    
    try {
      const startTime = Date.now()
      const response = await fetch('/api/cache/reload', {
        method: 'POST'
      })
      
      if (response.ok) {
        const data = await response.json()
        const duration = Date.now() - startTime
        
        // Add to refresh history
        setRefreshHistory(prev => [{
          timestamp: new Date(),
          duration,
          success: true,
          message: data.message || 'Cache refreshed successfully'
        }, ...prev.slice(0, 9)]) // Keep last 10 entries
        
        // Refresh status
        await fetchCacheStatus()
      } else {
        const errorData = await response.json()
        setRefreshHistory(prev => [{
          timestamp: new Date(),
          duration: Date.now() - startTime,
          success: false,
          message: errorData.error || 'Failed to refresh cache'
        }, ...prev.slice(0, 9)])
      }
    } catch (err) {
      const duration = Date.now() - Date.now()
      setRefreshHistory(prev => [{
        timestamp: new Date(),
        duration,
        success: false,
        message: 'Network error occurred'
      }, ...prev.slice(0, 9)])
      setError('Failed to refresh cache')
    } finally {
      setIsRefreshing(false)
    }
  }

  const formatDuration = (ms) => {
    if (ms < 1000) return `${ms}ms`
    return `${(ms / 1000).toFixed(1)}s`
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Database className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Schema Cache</h2>
            <p className="text-muted-foreground">Manage and monitor database schema cache</p>
          </div>
        </div>
        
        <button
          onClick={handleRefreshCache}
          disabled={isRefreshing}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Refreshing...' : 'Refresh Cache'}</span>
        </button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Cache Status</p>
              <div className="flex items-center space-x-2 mt-1">
                {cacheStatus.loaded ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className="font-medium">
                  {cacheStatus.loaded ? 'Loaded' : 'Not Loaded'}
                </span>
              </div>
            </div>
            <Database className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tables</p>
              <p className="text-2xl font-bold">{cacheStatus.tableCount.toLocaleString()}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Columns</p>
              <p className="text-2xl font-bold">{cacheStatus.columnCount.toLocaleString()}</p>
            </div>
            <Database className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Relationships</p>
              <p className="text-2xl font-bold">{cacheStatus.relationshipCount.toLocaleString()}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cache Details */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
            <Info className="w-5 h-5" />
            <span>Cache Information</span>
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Last Refresh:</span>
              <span className="text-sm font-medium">
                {cacheStatus.lastRefresh ? formatTimestamp(cacheStatus.lastRefresh) : 'Never'}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Synonyms:</span>
              <span className="text-sm font-medium">{cacheStatus.synonymCount.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Memory Usage:</span>
              <span className="text-sm font-medium">In Memory</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Storage:</span>
              <span className="text-sm font-medium">PostgreSQL</span>
            </div>
          </div>
        </div>

        {/* Refresh History */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>Refresh History</span>
          </h3>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {refreshHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground">No refresh history available</p>
            ) : (
              refreshHistory.map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                  <div className="flex items-center space-x-2">
                    {entry.success ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className="text-xs">{entry.message}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatTimestamp(entry.timestamp)} ({formatDuration(entry.duration)})
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span className="text-red-700 dark:text-red-300">{error}</span>
          </div>
        </div>
      )}

      {/* Cache Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Cache Actions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={handleRefreshCache}
            disabled={isRefreshing}
            className="flex items-center justify-center space-x-2 p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 text-primary ${isRefreshing ? 'animate-spin' : ''}`} />
            <div className="text-left">
              <div className="font-medium">Refresh Cache</div>
              <div className="text-xs text-muted-foreground">Reload schema from database</div>
            </div>
          </button>
          
          <button
            onClick={fetchCacheStatus}
            className="flex items-center justify-center space-x-2 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900"
          >
            <CheckCircle className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="font-medium">Check Status</div>
              <div className="text-xs text-muted-foreground">Update cache statistics</div>
            </div>
          </button>
          
          <button
            onClick={() => window.open('/api/cache/export', '_blank')}
            className="flex items-center justify-center space-x-2 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900"
          >
            <Database className="w-5 h-5 text-green-600" />
            <div className="text-left">
              <div className="font-medium">Export Cache</div>
              <div className="text-xs text-muted-foreground">Download cache data</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default CachePage
