import React from 'react'
import { MessageCircle, Database, Zap, Settings, BarChart3, Activity, TrendingUp, Wifi, Book, Plus, Search, Bell, User, Share2, Send, FileText, Brain, Wrench, Monitor, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const MainLayout = ({ activeTab, setActiveTab, connectionStatus, learningStats, children }) => {
  const { theme, toggleTheme, isDark } = useTheme();
  
  const mainTabs = [
    { id: 'chat', label: 'Chat Assistant', icon: MessageCircle },
    { id: 'quality-dashboard', label: 'Analytics', icon: BarChart3 },
    { id: 'learning', label: 'Knowledge Base', icon: Book },
    { id: 'cache', label: 'Database Cache', icon: Database }
  ]

  const integrations = [
    { id: 'knowledge-base', label: 'OPERA Docs', icon: FileText },
    { id: 'opera-docs-ingestion', label: 'Docs Ingestion', icon: Book }
  ]

  const tools = [
    { id: 'opera-analysis', label: 'OPERA Analysis', icon: Monitor },
    { id: 'connection-status', label: 'Database Status', icon: Database }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="header-modern">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-black">Oracle Database Assistant</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Theme Switcher */}
              <button 
                onClick={toggleTheme}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-blue-600" />
                )}
              </button>
              
              <button className="btn-primary flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>New Query</span>
              </button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-72 bg-white/80 backdrop-blur-md border-r border-gray-200 min-h-[calc(100vh-80px)]">
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-black">OracleConcierge</span>
            </div>
            
            {/* Main Navigation */}
            <div className="space-y-2 mb-10">
              {mainTabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`sidebar-item w-full ${activeTab === tab.id ? 'active' : ''}`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Integrations Section */}
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">INTEGRATIONS</h3>
              <div className="space-y-2">
                {integrations.map((integration) => {
                  const Icon = integration.icon
                  return (
                    <button
                      key={integration.id}
                      onClick={() => setActiveTab(integration.id)}
                      className="sidebar-item w-full"
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      <span>{integration.label}</span>
                    </button>
                  )
                })}
                <button className="sidebar-item w-full text-gray-500">
                  <Plus className="w-4 h-4 mr-2" />
                  <span>Add new plugin</span>
                </button>
              </div>
            </div>

            {/* Tools Section */}
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">TOOLS</h3>
              <div className="space-y-2">
                {tools.map((tool) => {
                  const Icon = tool.icon
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setActiveTab(tool.id)}
                      className="sidebar-item w-full"
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      <span>{tool.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Settings */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`sidebar-item w-full ${activeTab === 'settings' ? 'active' : ''}`}
            >
              <Settings className="w-5 h-5 mr-2" />
              <span>Settings</span>
            </button>

            {/* Footer */}
            <div className="absolute bottom-6 left-6">
              <button className="flex items-center space-x-2 text-gray-500 hover:text-black transition-colors">
                <span className="text-sm">Visit site</span>
                <TrendingUp className="w-4 h-4" />
              </button>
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
