import React, { useState, useEffect } from 'react'
import { Wifi, WifiOff, Database, Server, CheckCircle, XCircle, Clock, AlertTriangle, RefreshCw, Zap, Activity, BarChart3, Settings, Share2 } from 'lucide-react'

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
      interval = setInterval(checkAllConnections, 30000)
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
    } catch (error) {
      console.error('Error checking connections:', error)
    } finally {
      setIsChecking(false)
    }
  }

  const checkOracleConnection = async () => {
    const start = Date.now()
    try {
      const response = await fetch('/api/connections/oracle')
      const data = await response.json()
      return {
        status: data.connected ? 'connected' : 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: data.connected ? null : data.error
      }
    } catch (error) {
      return {
        status: 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: error.message
      }
    }
  }

  const checkPostgresConnection = async () => {
    const start = Date.now()
    try {
      const response = await fetch('/api/connections/postgres')
      const data = await response.json()
      return {
        status: data.connected ? 'connected' : 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: data.connected ? null : data.error
      }
    } catch (error) {
      return {
        status: 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: error.message
      }
    }
  }

  const checkMysqlConnection = async () => {
    const start = Date.now()
    try {
      const response = await fetch('/api/connections/mysql')
      const data = await response.json()
      return {
        status: data.connected ? 'connected' : 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: data.connected ? null : data.error
      }
    } catch (error) {
      return {
        status: 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: error.message
      }
    }
  }

  const checkLLMConnection = async () => {
    const start = Date.now()
    try {
      const response = await fetch('/api/connections/llm')
      const data = await response.json()
      return {
        status: data.connected ? 'connected' : 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: data.connected ? null : data.error
      }
    } catch (error) {
      return {
        status: 'error',
        latency: Date.now() - start,
        lastCheck: new Date().toISOString(),
        error: error.message
      }
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'checking':
        return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-800'
      case 'error':
        return 'bg-red-100 text-red-800'
      case 'checking':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const ProgressCircle = ({ progress, total, label, size = 60, color = "black" }) => {
    const circumference = 2 * Math.PI * (size / 2 - 5);
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / total) * circumference;

    return (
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
            <div className="text-lg font-bold">{progress}%</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        </div>
      </div>
    )
  }

  const mockData = {
    totalConnections: 4,
    activeConnections: 3,
    averageLatency: 45,
    uptime: 99.8,
    lastCheck: "2 minutes ago",
    connectionHealth: 87,
    services: [
      { name: "Oracle Database", status: "connected", latency: 32, uptime: "99.9%" },
      { name: "PostgreSQL", status: "connected", latency: 28, uptime: "99.8%" },
      { name: "MySQL", status: "error", latency: null, uptime: "95.2%" },
      { name: "LLM Service", status: "connected", latency: 125, uptime: "98.7%" }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-black">Connection Status</h1>
            <p className="text-gray-600 mt-1">Service Health & Performance Monitoring</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={checkAllConnections} 
              disabled={isChecking}
              className="btn-ghost flex items-center space-x-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Configure</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Connection Overview - Large Dark Card */}
        <div className="glass-card-dark p-6 col-span-2 row-span-2 min-h-[400px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-white">Connection Overview</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Activity className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 mb-12">
            <div className="flex flex-col justify-center">
              <div className="text-5xl font-bold text-white mb-2">{mockData.totalConnections}</div>
              <div className="text-sm text-white/70">Total services monitored</div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-5xl font-bold text-white mb-2">{mockData.activeConnections}</div>
              <div className="text-sm text-white/70">Services online</div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-12">
            <ProgressCircle progress={mockData.uptime * 10} total={1000} label="Uptime" size={100} color="white" />
            <ProgressCircle progress={mockData.connectionHealth} total={100} label="Health" size={100} color="white" />
            <ProgressCircle progress={Math.round((mockData.activeConnections / mockData.totalConnections) * 100)} total={100} label="Online" size={100} color="white" />
          </div>
        </div>

        {/* Service Status Grid */}
        <div className="glass-card p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Service Status</h3>
            <div className="flex items-center space-x-2">
              <label className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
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

          <div className="grid grid-cols-4 gap-4">
            {mockData.services.map((service, index) => (
              <div key={index} className="glass-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(service.status)}
                    <span className="font-medium text-sm">{service.name}</span>
                  </div>
                  <span className={`status-indicator ${getStatusColor(service.status)}`}>
                    {service.status}
                  </span>
                </div>
                
                <div className="space-y-2">
                  {service.latency && (
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Latency:</span>
                      <span className="font-medium">{service.latency}ms</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Uptime:</span>
                    <span className="font-medium">{service.uptime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Performance Metrics</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <BarChart3 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Response Time</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Uptime</span>
            </div>
          </div>

          <div className="h-32 relative">
            <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-between">
              {[65, 72, 68, 75, 82, 87, 89].map((value, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div className="flex flex-col space-y-1">
                    <div 
                      className="w-2 bg-green-500 rounded-t"
                      style={{ height: `${(value / 100) * 80}px` }}
                    ></div>
                    <div 
                      className="w-2 bg-blue-500 rounded-t"
                      style={{ height: `${(Math.random() * 40 + 20)}px` }}
                    ></div>
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute top-4 right-4 text-sm font-medium text-green-600">
              {mockData.averageLatency}ms avg
            </div>
          </div>
        </div>

        {/* Connection Details */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Connection Details</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Oracle Database</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div>Host: Configured</div>
                <div>Port: 1521</div>
                <div>Service: Configured</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">PostgreSQL</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div>Host: Configured</div>
                <div>Port: 5432</div>
                <div>Database: Configured</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4 mt-4">
            <div>
              <h4 className="font-medium mb-2">LLM Service</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div>Provider: ollama</div>
                <div>Host: http://localhost:11434</div>
                <div>Model: llama3.1:8b</div>
              </div>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">System Information</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Server className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Environment:</span>
              <span className="font-medium">{import.meta.env.MODE || 'production'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Version:</span>
              <span className="font-medium">2.0.0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-green-600">Operational</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Last Check:</span>
              <span className="font-medium">{mockData.lastCheck}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConnectionStatusPage