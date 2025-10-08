import React from 'react'
import { MessageCircle, Database, Zap, Settings, BarChart3, Activity, TrendingUp, Wifi } from 'lucide-react'

const MainLayout = ({ activeTab, setActiveTab, connectionStatus, learningStats, children }) => {
  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageCircle, description: 'AI-powered database assistant' },
    { id: 'report-builder', label: 'Report Builder', icon: BarChart3, description: 'Create custom reports' },
    { id: 'opera-analysis', label: 'OPERA Analysis', icon: TrendingUp, description: 'Advanced analytics' },
    { id: 'cache', label: 'Cache', icon: Database, description: 'Schema cache management' },
    { id: 'knowledge-base', label: 'Knowledge Base', icon: Activity, description: 'Document corpus browser' },
    { id: 'learning', label: 'Learning', icon: Activity, description: 'AI learning analytics' },
    { id: 'connection-status', label: 'Connections', icon: Wifi, description: 'Service status monitor' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'System configuration' }
  ]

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
                <p className="text-sm text-muted-foreground">OPERA Database Intelligence Platform</p>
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
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout
