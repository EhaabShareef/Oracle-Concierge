import React, { useState, useEffect } from 'react'
import { 
  BarChart3, 
  RefreshCw, 
  Database, 
  Table, 
  Columns, 
  Link,
  Clock,
  TrendingUp,
  Activity,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const Cache = () => {
  const [cacheStats, setCacheStats] = useState({})
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(null)
  const [refreshHistory, setRefreshHistory] = useState([])

  useEffect(() => {
    fetchCacheStats()
    fetchRefreshHistory()
  }, [])

  const fetchCacheStats = async () => {
    try {
      const response = await fetch('/api/cache/stats')
      if (response.ok) {
        const data = await response.json()
        setCacheStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch cache stats:', error)
    }
  }

  const fetchRefreshHistory = async () => {
    try {
      const response = await fetch('/api/cache/history')
      if (response.ok) {
        const data = await response.json()
        setRefreshHistory(data)
      }
    } catch (error) {
      console.error('Failed to fetch refresh history:', error)
    }
  }

  const refreshCache = async () => {
    setIsRefreshing(true)
    try {
      const response = await fetch('/api/cache/refresh', {
        method: 'POST'
      })
      
      if (response.ok) {
        const result = await response.json()
        setLastRefresh(new Date())
        fetchCacheStats()
        fetchRefreshHistory()
      }
    } catch (error) {
      console.error('Failed to refresh cache:', error)
    } finally {
      setIsRefreshing(false)
    }
  }

  const StatCard = ({ title, value, icon: Icon, description, trend }) => (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      {trend && (
        <div className="flex items-center mt-2 text-sm text-green-600">
          <TrendingUp className="w-4 h-4 mr-1" />
          {trend}% increase
        </div>
      )}
    </div>
  )

  const RefreshHistoryItem = ({ refresh }) => (
    <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Database className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="font-medium">Schema Cache Refresh</p>
          <p className="text-sm text-muted-foreground">
            {new Date(refresh.timestamp).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="text-right">
        <div className="flex items-center space-x-2">
          {refresh.success ? (
            <CheckCircle className="w-4 h-4 text-green-500" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-500" />
          )}
          <span className="text-sm font-medium">
            {refresh.success ? 'Success' : 'Failed'}
          </span>
        </div>
        {refresh.duration && (
          <p className="text-xs text-muted-foreground">
            {refresh.duration}s
          </p>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Schema Cache</h2>
            <p className="text-muted-foreground">Monitor database schema cache status and performance</p>
          </div>
        </div>
        
        <button
          onClick={refreshCache}
          disabled={isRefreshing}
          className="bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isRefreshing ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          <span>Refresh Cache</span>
        </button>
      </div>

      {/* Cache Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Tables Cached"
          value={cacheStats.tables || 0}
          icon={Table}
          description="Oracle tables in cache"
          trend={12}
        />
        <StatCard
          title="Columns Cached"
          value={cacheStats.columns || 0}
          icon={Columns}
          description="Table columns cached"
          trend={8}
        />
        <StatCard
          title="Relationships"
          value={cacheStats.relationships || 0}
          icon={Link}
          description="Foreign key relationships"
          trend={15}
        />
        <StatCard
          title="Cache Age"
          value={cacheStats.age || 'Unknown'}
          icon={Clock}
          description="Last updated"
        />
      </div>

      {/* Cache Health */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Activity className="w-5 h-5" />
          <span>Cache Health</span>
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-medium">Cache Status</span>
            </div>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
              Healthy
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Memory Usage</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {cacheStats.memoryUsage || 'Loading...'}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">Last Refresh</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {lastRefresh ? lastRefresh.toLocaleString() : 'Never'}
            </span>
          </div>
        </div>
      </div>

      {/* Cache Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table Details */}
        <div className="bg-card border rounded-lg p-6">
          <h3 className="font-semibold mb-4 flex items-center space-x-2">
            <Table className="w-5 h-5" />
            <span>Tables in Cache</span>
          </h3>
          
          <div className="space-y-2">
            {cacheStats.tableDetails ? (
              cacheStats.tableDetails.slice(0, 5).map((table, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-accent rounded">
                  <span className="font-medium">{table.name}</span>
                  <span className="text-sm text-muted-foreground">{table.columns} columns</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Table className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No table details available</p>
              </div>
            )}
          </div>
        </div>

        {/* Column Details */}
        <div className="bg-card border rounded-lg p-6">
          <h3 className="font-semibold mb-4 flex items-center space-x-2">
            <Columns className="w-5 h-5" />
            <span>Column Types</span>
          </h3>
          
          <div className="space-y-2">
            {cacheStats.columnTypes ? (
              Object.entries(cacheStats.columnTypes).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between p-2 bg-accent rounded">
                  <span className="font-medium">{type}</span>
                  <span className="text-sm text-muted-foreground">{count} columns</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Columns className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No column type data available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Refresh History */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Clock className="w-5 h-5" />
          <span>Refresh History</span>
        </h3>
        
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {refreshHistory.length > 0 ? (
            refreshHistory.map((refresh, index) => (
              <RefreshHistoryItem key={index} refresh={refresh} />
            ))
          ) : (
            <div className="text-center py-8">
              <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No refresh history available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cache
