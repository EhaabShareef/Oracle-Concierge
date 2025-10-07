import React, { useState, useEffect } from 'react'
import { MessageCircle, Database, Zap, Settings, BarChart3, Activity } from 'lucide-react'
import Chat from './components/Chat'
import QueryBuilder from './components/QueryBuilder'
import Connections from './components/Connections'
import Cache from './components/Cache'
import Learning from './components/Learning'
import SettingsPage from './components/Settings'

const App = () => {
  const [activeTab, setActiveTab] = useState('chat')
  const [connectionStatus, setConnectionStatus] = useState('disconnected')
  const [learningStats, setLearningStats] = useState({
    totalQueries: 0,
    learnedSynonyms: 0,
    feedbackCount: 0,
    accuracyRate: 0
  })

  useEffect(() => {
    // Fetch initial connection status and learning stats
    fetchConnectionStatus()
    fetchLearningStats()
  }, [])

  const fetchConnectionStatus = async () => {
    try {
      const response = await fetch('/api/status')
      if (response.ok) {
        setConnectionStatus('connected')
      }
    } catch (error) {
      setConnectionStatus('disconnected')
    }
  }

  const fetchLearningStats = async () => {
    try {
      const response = await fetch('/api/learning/stats')
      if (response.ok) {
        const stats = await response.json()
        setLearningStats(stats)
      }
    } catch (error) {
      console.error('Failed to fetch learning stats:', error)
    }
  }

  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageCircle, description: 'Natural language queries' },
    { id: 'query-builder', label: 'Query Builder', icon: Database, description: 'Visual SQL builder' },
    { id: 'connections', label: 'Connections', icon: Zap, description: 'Database connections' },
    { id: 'cache', label: 'Cache', icon: BarChart3, description: 'Schema cache status' },
    { id: 'learning', label: 'Learning', icon: Activity, description: 'AI learning insights' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'System configuration' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chat':
        return <Chat onLearningUpdate={fetchLearningStats} />
      case 'query-builder':
        return <QueryBuilder />
      case 'connections':
        return <Connections onStatusChange={setConnectionStatus} />
      case 'cache':
        return <Cache />
      case 'learning':
        return <Learning stats={learningStats} />
      case 'settings':
        return <SettingsPage />
      default:
        return <Chat onLearningUpdate={fetchLearningStats} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Query Concierge</h1>
                <p className="text-sm text-muted-foreground">Chat with your OPERA database</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Connection Status */}
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  connectionStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'
                }`} />
                <span className="text-sm text-muted-foreground capitalize">
                  {connectionStatus}
                </span>
              </div>

              {/* Learning Indicator */}
              {learningStats.totalQueries > 0 && (
                <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 dark:bg-blue-950 rounded-full">
                  <Activity className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-600 font-medium">
                    {learningStats.totalQueries} queries learned
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-card border-r border-border min-h-[calc(100vh-80px)]">
          <div className="p-4">
            <div className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium">{tab.label}</div>
                      <div className={`text-xs ${
                        activeTab === tab.id ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}>
                        {tab.description}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderTabContent()}
        </main>
      </div>
    </div>
  )
}

export default App
