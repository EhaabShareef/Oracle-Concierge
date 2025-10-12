import React, { useState, useEffect, Suspense, lazy } from 'react'
import MainLayout from './frontend/layouts/MainLayout'

const ChatPage = lazy(() => import('./frontend/pages/ChatPage'))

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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatPage onLearningUpdate={fetchLearningStats} />
      default:
        return <ChatPage onLearningUpdate={fetchLearningStats} />
    }
  }

  return (
    <MainLayout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      connectionStatus={connectionStatus}
      learningStats={learningStats}
    >
      <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading module...</div>}>
        {renderTabContent()}
      </Suspense>
    </MainLayout>
  )
}

export default App