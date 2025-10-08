import React, { useState, useEffect } from 'react'
import { Wifi, WifiOff, Database, Server, CheckCircle, XCircle, Clock, AlertTriangle, RefreshCw, Zap } from 'lucide-react'

const ConnectionStatusPage = () => {
  const [connections, setConnections] = useState({
    oracle: { status: 'unknown', latency: null, lastCheck: null, error: null },
    postgres: { status: 'unknown', latency: null, lastCheck: null, error: null },
    mysql: { status: 'unknown', latency: null, lastCheck: null, error: null },
    llm: { status: 'unknown', latency: null, lastCheck: null, error: null }
  })
  const [isChecking, setIsChecking] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(false)

  useEffect(() => {
    checkAllConnections()
  }, [])

  useEffect(() => {
    let interval
    if (autoRefresh) {
      interval = setInterval(checkAllConnections, 30000) // Check every 30 seconds
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRefresh])

  const checkAllConnections = async () => {
    setIsChecking(true)
    
    try {
      const [oracleStatus, postgresStatus, mysqlStatus, llmStatus] = await Promise.allSettled([
        checkOracleConnection(),
        checkPostgresConnection(),
        checkMysqlConnection(),
        checkLLMConnection()
      ])

      setConnections(prev => ({
        ...prev,
        oracle: oracleStatus.status === 'fulfilled' ? oracleStatus.value : { 
          status: 'error', 
          error: oracleStatus.reason?.message || 'Connection failed',
          lastCheck: new Date().toISOString()
        },
        postgres: postgresStatus.status === 'fulfilled' ? postgresStatus.value : { 
          status: 'error', 
          error: postgresStatus.reason?.message || 'Connection failed',
          lastCheck: new Date().toISOString()
        },
        mysql: mysqlStatus.status === 'fulfilled' ? mysqlStatus.value : { 
          status: 'error', 
          error: mysqlStatus.reason?.message || 'Connection failed',
          lastCheck: new Date().toISOString()
        },
        llm: llmStatus.status === 'fulfilled' ? llmStatus.value : { 
          status: 'error', 
          error: llmStatus.reason?.message || 'Connection failed',
          lastCheck: new Date().toISOString()
        }
      }))
    } finally {
      setIsChecking(false)
    }
  }

  const checkOracleConnection = async () => {
    const startTime = Date.now()
    try {
      const response = await fetch('/api/connections/oracle/test', {
        method: 'POST'
      })
      const latency = Date.now() - startTime
      
      if (response.ok) {
        const data = await response.json()
        return {
          status: 'connected',
          latency,
          lastCheck: new Date().toISOString(),
          error: null,
          ...data
        }
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      throw new Error(`Oracle: ${error.message}`)
    }
  }

  const checkPostgresConnection = async () => {
    const startTime = Date.now()
    try {
      const response = await fetch('/api/connections/postgres/test', {
        method: 'POST'
      })
      const latency = Date.now() - startTime
      
      if (response.ok) {
        const data = await response.json()
        return {
          status: 'connected',
          latency,
          lastCheck: new Date().toISOString(),
          error: null,
          ...data
        }
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      throw new Error(`PostgreSQL: ${error.message}`)
    }
  }

  const checkMysqlConnection = async () => {
    const startTime = Date.now()
    try {
      const response = await fetch('/api/connections/mysql/test', {
        method: 'POST'
      })
      const latency = Date.now() - startTime
      
      if (response.ok) {
        const data = await response.json()
        return {
          status: 'connected',
          latency,
          lastCheck: new Date().toISOString(),
          error: null,
          ...data
        }
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      throw new Error(`MySQL: ${error.message}`)
    }
  }

  const checkLLMConnection = async () => {
    const startTime = Date.now()
    try {
      const response = await fetch('/api/connections/llm/test', {
        method: 'POST'
      })
      const latency = Date.now() - startTime
      
      if (response.ok) {
        const data = await response.json()
        return {
          status: 'connected',
          latency,
          lastCheck: new Date().toISOString(),
          error: null,
          ...data
        }
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      throw new Error(`LLM: ${error.message}`)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'unknown':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <WifiOff className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
      case 'error':
        return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
      case 'unknown':
        return 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800'
      default:
        return 'bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800'
    }
  }

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Never'
    return new Date(timestamp).toLocaleString()
  }

  const formatLatency = (latency) => {
    if (latency === null) return '-'
    if (latency < 1000) return `${latency}ms`
    return `${(latency / 1000).toFixed(1)}s`
  }

  const getOverallStatus = () => {
    const statuses = Object.values(connections).map(conn => conn.status)
    if (statuses.every(status => status === 'connected')) return 'healthy'
    if (statuses.some(status => status === 'connected')) return 'partial'
    return 'unhealthy'
  }

  const overallStatus = getOverallStatus()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Server className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Connection Status</h2>
            <p className="text-muted-foreground">Monitor database and service connections</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Auto-refresh</span>
          </label>
          
          <button
            onClick={checkAllConnections}
            disabled={isChecking}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
            <span>Check All</span>
          </button>
        </div>
      </div>

      {/* Overall Status */}
      <div className={`p-4 rounded-lg border ${
        overallStatus === 'healthy' 
          ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
          : overallStatus === 'partial'
          ? 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800'
          : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
      }`}>
        <div className="flex items-center space-x-3">
          {overallStatus === 'healthy' ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : overallStatus === 'partial' ? (
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
          ) : (
            <XCircle className="w-6 h-6 text-red-500" />
          )}
          <div>
            <h3 className="font-semibold">
              {overallStatus === 'healthy' ? 'All Systems Operational' : 
               overallStatus === 'partial' ? 'Partial Connectivity' : 
               'Connection Issues Detected'}
            </h3>
            <p className="text-sm opacity-80">
              {overallStatus === 'healthy' ? 'All services are running normally' :
               overallStatus === 'partial' ? 'Some services may have issues' :
               'Multiple services are experiencing problems'}
            </p>
          </div>
        </div>
      </div>

      {/* Connection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Oracle Database */}
        <div className={`p-6 rounded-lg border ${getStatusColor(connections.oracle.status)}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-blue-500" />
              <div>
                <h3 className="font-semibold">Oracle Database</h3>
                <p className="text-sm opacity-80">Primary database connection</p>
              </div>
            </div>
            {getStatusIcon(connections.oracle.status)}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Status:</span>
              <span className="text-sm font-medium capitalize">{connections.oracle.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Latency:</span>
              <span className="text-sm font-medium">{formatLatency(connections.oracle.latency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Last Check:</span>
              <span className="text-sm font-medium">{formatTimestamp(connections.oracle.lastCheck)}</span>
            </div>
            {connections.oracle.error && (
              <div className="mt-2 p-2 bg-red-100 dark:bg-red-900 rounded text-xs">
                {connections.oracle.error}
              </div>
            )}
          </div>
        </div>

        {/* PostgreSQL */}
        <div className={`p-6 rounded-lg border ${getStatusColor(connections.postgres.status)}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-green-500" />
              <div>
                <h3 className="font-semibold">PostgreSQL</h3>
                <p className="text-sm opacity-80">Cache and metadata storage</p>
              </div>
            </div>
            {getStatusIcon(connections.postgres.status)}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Status:</span>
              <span className="text-sm font-medium capitalize">{connections.postgres.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Latency:</span>
              <span className="text-sm font-medium">{formatLatency(connections.postgres.latency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Last Check:</span>
              <span className="text-sm font-medium">{formatTimestamp(connections.postgres.lastCheck)}</span>
            </div>
            {connections.postgres.error && (
              <div className="mt-2 p-2 bg-red-100 dark:bg-red-900 rounded text-xs">
                {connections.postgres.error}
              </div>
            )}
          </div>
        </div>

        {/* MySQL */}
        <div className={`p-6 rounded-lg border ${getStatusColor(connections.mysql.status)}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-orange-500" />
              <div>
                <h3 className="font-semibold">MySQL</h3>
                <p className="text-sm opacity-80">Alternative database support</p>
              </div>
            </div>
            {getStatusIcon(connections.mysql.status)}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Status:</span>
              <span className="text-sm font-medium capitalize">{connections.mysql.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Latency:</span>
              <span className="text-sm font-medium">{formatLatency(connections.mysql.latency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Last Check:</span>
              <span className="text-sm font-medium">{formatTimestamp(connections.mysql.lastCheck)}</span>
            </div>
            {connections.mysql.error && (
              <div className="mt-2 p-2 bg-red-100 dark:bg-red-900 rounded text-xs">
                {connections.mysql.error}
              </div>
            )}
          </div>
        </div>

        {/* LLM Service */}
        <div className={`p-6 rounded-lg border ${getStatusColor(connections.llm.status)}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Zap className="w-6 h-6 text-purple-500" />
              <div>
                <h3 className="font-semibold">LLM Service</h3>
                <p className="text-sm opacity-80">Ollama AI model service</p>
              </div>
            </div>
            {getStatusIcon(connections.llm.status)}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Status:</span>
              <span className="text-sm font-medium capitalize">{connections.llm.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Latency:</span>
              <span className="text-sm font-medium">{formatLatency(connections.llm.latency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Last Check:</span>
              <span className="text-sm font-medium">{formatTimestamp(connections.llm.lastCheck)}</span>
            </div>
            {connections.llm.error && (
              <div className="mt-2 p-2 bg-red-100 dark:bg-red-900 rounded text-xs">
                {connections.llm.error}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Connection Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Connection Details</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Oracle Database</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Host: {process.env.ORACLE_HOST || 'localhost'}</div>
                <div>Port: {process.env.ORACLE_PORT || '1521'}</div>
                <div>Service: {process.env.ORACLE_SERVICE_NAME || 'XE'}</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">PostgreSQL</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Host: {process.env.POSTGRES_HOST || 'localhost'}</div>
                <div>Port: {process.env.POSTGRES_PORT || '5432'}</div>
                <div>Database: {process.env.POSTGRES_DATABASE || 'query_concierge_cache'}</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">LLM Service</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Provider: {process.env.LLM_PROVIDER || 'ollama'}</div>
                <div>Host: {process.env.LLM_HOST || 'http://localhost:11434'}</div>
                <div>Model: {process.env.LLM_MODEL || 'llama3.1:8b'}</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">System Info</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Node.js: {process.version}</div>
                <div>Platform: {process.platform}</div>
                <div>Uptime: {Math.floor(process.uptime())}s</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConnectionStatusPage
