import React from 'react'
import { MessageCircle, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const MainLayout = ({ activeTab, setActiveTab, connectionStatus, learningStats, children }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  const mainTabs = [
    { id: 'chat', label: 'Chat Assistant', icon: MessageCircle }
  ]

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar Navigation */}
      <nav className="w-64 bg-card dark:bg-neutral-900 border-r border-border dark:border-neutral-700 flex flex-col">
        <div className="p-6 flex-1">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">OracleConcierge</span>
          </div>
          
          {/* Theme Toggle */}
          <div className="mb-6">
            <button 
              onClick={toggleTheme}
              className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-muted dark:hover:bg-neutral-800 transition-colors"
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600" />
              )}
              <span className="text-sm font-medium text-foreground">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>
          </div>
          
          {/* Main Navigation */}
          <div className="space-y-2 mb-8">
            {mainTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground hover:bg-muted dark:hover:bg-neutral-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

        </div>

        {/* Footer Status */}
        <div className="p-4 border-t border-border dark:border-neutral-700">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <div className={`w-2 h-2 rounded-full ${connectionStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>{connectionStatus === 'connected' ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  )
}

export default MainLayout