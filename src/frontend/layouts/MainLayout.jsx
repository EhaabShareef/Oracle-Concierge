import React from 'react'
import { MessageCircle, Database, Zap, Settings, BarChart3, Activity, TrendingUp, Wifi, Book, Plus, Search, Bell, User, Share2, Send } from 'lucide-react'

const MainLayout = ({ activeTab, setActiveTab, connectionStatus, learningStats, children }) => {
  const mainTabs = [
    { id: 'chat', label: 'Dashboard', icon: MessageCircle },
    { id: 'quality-dashboard', label: 'Statistics', icon: BarChart3 },
    { id: 'learning', label: 'Documents', icon: Book },
    { id: 'cache', label: 'My Tasks', icon: Activity }
  ]

  const integrations = [
    { id: 'knowledge-base', label: 'Slack', icon: MessageCircle },
    { id: 'documentation-learning', label: 'Notion', icon: Book }
  ]

  const teams = [
    { id: 'opera-analysis', label: 'SEO' },
    { id: 'connection-status', label: 'Marketing' }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="header-modern">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-black">Hi, User!</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="btn-primary flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Create</span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Search className="w-5 h-5 text-gray-600" />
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
              <span className="text-xl font-bold text-black">QueryConcierge</span>
            </div>
            
            {/* Main Navigation */}
            <div className="space-y-1 mb-8">
              {mainTabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`sidebar-item w-full ${activeTab === tab.id ? 'active' : ''}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Integrations Section */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">INTEGRATIONS</h3>
              <div className="space-y-1">
                {integrations.map((integration) => {
                  const Icon = integration.icon
                  return (
                    <button
                      key={integration.id}
                      onClick={() => setActiveTab(integration.id)}
                      className="sidebar-item w-full"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{integration.label}</span>
                    </button>
                  )
                })}
                <button className="sidebar-item w-full text-gray-500">
                  <Plus className="w-4 h-4" />
                  <span>Add new plugin</span>
                </button>
              </div>
            </div>

            {/* Teams Section */}
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">TEAMS</h3>
              <div className="space-y-1">
                {teams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setActiveTab(team.id)}
                    className="sidebar-item w-full"
                  >
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span>{team.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Settings */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`sidebar-item w-full ${activeTab === 'settings' ? 'active' : ''}`}
            >
              <Settings className="w-5 h-5" />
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
