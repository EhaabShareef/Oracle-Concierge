import React, { useState, useEffect } from 'react'
import { 
  Settings as SettingsIcon, 
  Save, 
  RotateCcw, 
  Database, 
  Server,
  Shield,
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'

const Settings = () => {
  const [settings, setSettings] = useState({})
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState(null)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    }
  }

  const saveSettings = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        setSaveStatus('success')
        setTimeout(() => setSaveStatus(null), 3000)
      } else {
        setSaveStatus('error')
        setTimeout(() => setSaveStatus(null), 3000)
      }
    } catch (error) {
      console.error('Failed to save settings:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus(null), 3000)
    } finally {
      setIsSaving(false)
    }
  }

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      fetchSettings() // Reload original settings
    }
  }

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
  }

  const SettingGroup = ({ title, icon: Icon, children }) => (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  )

  const SettingItem = ({ label, description, children }) => (
    <div className="space-y-2">
      <div>
        <label className="font-medium text-sm">{label}</label>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Settings</h2>
            <p className="text-muted-foreground">Configure Query Concierge system settings</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={resetToDefaults}
            className="bg-secondary text-secondary-foreground py-2 px-4 rounded-lg hover:bg-secondary/80 flex items-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
          
          <button
            onClick={saveSettings}
            disabled={isSaving}
            className="bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Save Status */}
      {saveStatus && (
        <div className={`p-4 rounded-lg flex items-center space-x-2 ${
          saveStatus === 'success' 
            ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' 
            : 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800'
        }`}>
          {saveStatus === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-red-600" />
          )}
          <span className={`font-medium ${
            saveStatus === 'success' ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
          }`}>
            {saveStatus === 'success' ? 'Settings saved successfully!' : 'Failed to save settings'}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Database Settings */}
        <SettingGroup title="Database Configuration" icon={Database}>
          <div className="space-y-4">
            <SettingItem 
              label="Default Query Limit" 
              description="Maximum number of rows returned by default"
            >
              <input
                type="number"
                value={settings.database?.defaultLimit || 200}
                onChange={(e) => updateSetting('database', 'defaultLimit', parseInt(e.target.value))}
                min="1"
                max="2000"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
            
            <SettingItem 
              label="Maximum Query Limit" 
              description="Absolute maximum rows that can be returned"
            >
              <input
                type="number"
                value={settings.database?.maxLimit || 2000}
                onChange={(e) => updateSetting('database', 'maxLimit', parseInt(e.target.value))}
                min="1"
                max="10000"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
            
            <SettingItem 
              label="Query Timeout (ms)" 
              description="Maximum time to wait for Oracle queries"
            >
              <input
                type="number"
                value={settings.database?.timeout || 15000}
                onChange={(e) => updateSetting('database', 'timeout', parseInt(e.target.value))}
                min="1000"
                max="60000"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
          </div>
        </SettingGroup>

        {/* Server Settings */}
        <SettingGroup title="Server Configuration" icon={Server}>
          <div className="space-y-4">
            <SettingItem 
              label="Server Port" 
              description="Port for the Query Concierge server"
            >
              <input
                type="number"
                value={settings.server?.port || 8080}
                onChange={(e) => updateSetting('server', 'port', parseInt(e.target.value))}
                min="1000"
                max="65535"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
            
            <SettingItem 
              label="Enable CORS" 
              description="Allow cross-origin requests"
            >
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.server?.cors || false}
                  onChange={(e) => updateSetting('server', 'cors', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Enable CORS</span>
              </label>
            </SettingItem>
            
            <SettingItem 
              label="Log Level" 
              description="Verbosity of system logs"
            >
              <select
                value={settings.server?.logLevel || 'info'}
                onChange={(e) => updateSetting('server', 'logLevel', e.target.value)}
                className="w-full p-2 border border-input rounded-lg bg-background"
              >
                <option value="error">Error</option>
                <option value="warn">Warning</option>
                <option value="info">Info</option>
                <option value="debug">Debug</option>
              </select>
            </SettingItem>
          </div>
        </SettingGroup>

        {/* Security Settings */}
        <SettingGroup title="Security & Safety" icon={Shield}>
          <div className="space-y-4">
            <SettingItem 
              label="Enable Query Logging" 
              description="Log all executed queries for audit purposes"
            >
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.security?.logQueries || true}
                  onChange={(e) => updateSetting('security', 'logQueries', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Log queries</span>
              </label>
            </SettingItem>
            
            <SettingItem 
              label="Require Query Approval" 
              description="Manually approve queries before execution"
            >
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.security?.requireApproval || false}
                  onChange={(e) => updateSetting('security', 'requireApproval', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Require approval</span>
              </label>
            </SettingItem>
            
            <SettingItem 
              label="Allow DDL Queries" 
              description="Allow CREATE, ALTER, DROP statements (dangerous)"
            >
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.security?.allowDDL || false}
                  onChange={(e) => updateSetting('security', 'allowDDL', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Allow DDL</span>
              </label>
            </SettingItem>
          </div>
        </SettingGroup>

        {/* Performance Settings */}
        <SettingGroup title="Performance & Caching" icon={Zap}>
          <div className="space-y-4">
            <SettingItem 
              label="Cache Refresh Interval" 
              description="How often to refresh the schema cache (hours)"
            >
              <input
                type="number"
                value={settings.performance?.cacheRefreshHours || 24}
                onChange={(e) => updateSetting('performance', 'cacheRefreshHours', parseInt(e.target.value))}
                min="1"
                max="168"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
            
            <SettingItem 
              label="Memory Cache Size" 
              description="Maximum number of queries to keep in memory"
            >
              <input
                type="number"
                value={settings.performance?.memoryCacheSize || 1000}
                onChange={(e) => updateSetting('performance', 'memoryCacheSize', parseInt(e.target.value))}
                min="100"
                max="10000"
                className="w-full p-2 border border-input rounded-lg bg-background"
              />
            </SettingItem>
            
            <SettingItem 
              label="Enable Query Optimization" 
              description="Automatically optimize generated queries"
            >
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.performance?.optimizeQueries || true}
                  onChange={(e) => updateSetting('performance', 'optimizeQueries', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Optimize queries</span>
              </label>
            </SettingItem>
          </div>
        </SettingGroup>
      </div>

      {/* Current Configuration Summary */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Clock className="w-5 h-5" />
          <span>Current Configuration</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {settings.database?.defaultLimit || 200}
            </div>
            <div className="text-sm text-muted-foreground">Default Limit</div>
          </div>
          
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {Math.round((settings.database?.timeout || 15000) / 1000)}s
            </div>
            <div className="text-sm text-muted-foreground">Query Timeout</div>
          </div>
          
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {settings.server?.port || 8080}
            </div>
            <div className="text-sm text-muted-foreground">Server Port</div>
          </div>
          
          <div className="text-center p-4 bg-accent rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {settings.performance?.cacheRefreshHours || 24}h
            </div>
            <div className="text-sm text-muted-foreground">Cache Refresh</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
