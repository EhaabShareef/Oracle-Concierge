import React, { useState, useEffect } from 'react'
import { 
  Zap, 
  Database, 
  Server, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  AlertTriangle,
  Clock,
  Activity
} from 'lucide-react'

const Connections = ({ onStatusChange }) => {
  const [connections, setConnections] = useState({})
  const [isTesting, setIsTesting] = useState(false)
  const [lastTested, setLastTested] = useState(null)

  useEffect(() => {
    fetchConnectionStatus()
  }, [])

  const fetchConnectionStatus = async () => {
    try {
      const response = await fetch('/api/connections/status')
      if (response.ok) {
        const data = await response.json()
        setConnections(data)
      }
    } catch (error) {
      console.error('Failed to fetch connection status:', error)
    }
  }

  const testConnection = async (type) => {
    setIsTesting(true)
    try {
      const response = await fetch(`/api/connections/test/${type}`, {
        method: 'POST'
      })
      
      if (response.ok) {
        const result = await response.json()
        setConnections(prev => ({
          ...prev,
          [type]: {
            ...prev[type],
            status: result.success ? 'connected' : 'error',
            lastTested: new Date(),
            error: result.error
          }
        }))
        
        if (onStatusChange) {
          onStatusChange(result.success ? 'connected' : 'error')
        }
      }
    } catch (error) {
      console.error(`Failed to test ${type} connection:`, error)
    } finally {
      setIsTesting(false)
      setLastTested(new Date())
    }
  }

  const testAllConnections = async () => {
    setIsTesting(true)
    try {
      await Promise.all([
        testConnection('oracle'),
        testConnection('cache')
      ])
    } finally {
      setIsTesting(false)
    }
  }

  const ConnectionCard = ({ type, connection }) => (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            {type === 'oracle' ? (
              <Database className="w-6 h-6 text-primary" />
            ) : (
              <Server className="w-6 h-6 text-primary" />
            )}
          </div>
          <div>
            <h3 className="font-semibold capitalize">{type} Database</h3>
            <p className="text-sm text-muted-foreground">
              {type === 'oracle' ? 'Source database' : 'Cache & learning database'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            connection?.status === 'connected' ? 'bg-green-500' :
            connection?.status === 'error' ? 'bg-red-500' :
            'bg-yellow-500'
          }`} />
          <span className="text-sm font-medium capitalize">
            {connection?.status || 'unknown'}
          </span>
        </div>
      </div>

      {connection && (
        <div className="space-y-3">
          {/* Connection Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Host:</span>
              <p className="font-medium">{connection.host}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Port:</span>
              <p className="font-medium">{connection.port}</p>
            </div>
            {connection.database && (
              <div>
                <span className="text-muted-foreground">Database:</span>
                <p className="font-medium">{connection.database}</p>
              </div>
            )}
            <div>
              <span className="text-muted-foreground">User:</span>
              <p className="font-medium">{connection.user}</p>
            </div>
          </div>

          {/* Status Information */}
          {connection.status === 'connected' && (
            <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-800 dark:text-green-200">
                  Connection successful
                </span>
              </div>
              {connection.lastTested && (
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Last tested: {new Date(connection.lastTested).toLocaleString()}
                </p>
              )}
            </div>
          )}

          {connection.status === 'error' && (
            <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <XCircle className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-800 dark:text-red-200">
                  Connection failed
                </span>
              </div>
              {connection.error && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                  {connection.error}
                </p>
              )}
            </div>
          )}

          {/* Test Button */}
          <button
            onClick={() => testConnection(type)}
            disabled={isTesting}
            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isTesting ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Activity className="w-4 h-4" />
            )}
            <span>Test Connection</span>
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Zap className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Database Connections</h2>
            <p className="text-muted-foreground">Monitor and test database connections</p>
          </div>
        </div>
        
        <button
          onClick={testAllConnections}
          disabled={isTesting}
          className="bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isTesting ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          <span>Test All</span>
        </button>
      </div>

      {/* Connection Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConnectionCard type="oracle" connection={connections.oracle} />
        <ConnectionCard type="cache" connection={connections.cache} />
      </div>

      {/* Connection Summary */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Clock className="w-5 h-5" />
          <span>Connection Summary</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {Object.values(connections).filter(conn => conn?.status === 'connected').length}
            </div>
            <div className="text-sm text-muted-foreground">Connected</div>
          </div>
          
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {Object.values(connections).filter(conn => conn?.status === 'error').length}
            </div>
            <div className="text-sm text-muted-foreground">Failed</div>
          </div>
          
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {Object.values(connections).filter(conn => !conn?.status).length}
            </div>
            <div className="text-sm text-muted-foreground">Unknown</div>
          </div>
        </div>

        {lastTested && (
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Last tested all connections: {lastTested.toLocaleString()}
          </p>
        )}
      </div>

      {/* Connection Requirements */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-yellow-500" />
          <span>Connection Requirements</span>
        </h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Oracle Database</h4>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Oracle Instant Client must be installed</li>
              <li>• Network access to Oracle server</li>
              <li>• Valid credentials with SELECT permissions</li>
              <li>• OPERA schema access</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">Cache Database (PostgreSQL)</h4>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• PostgreSQL server running</li>
              <li>• Database created (opera_cache)</li>
              <li>• Migrations executed</li>
              <li>• Valid connection credentials</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Connections
