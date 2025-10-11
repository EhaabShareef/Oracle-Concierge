import React, { useState, useEffect } from 'react'
import MainLayout from './frontend/layouts/MainLayout'
import ChatPage from './frontend/pages/ChatPage'
import ReportBuilderPage from './frontend/pages/ReportBuilderPage'
import OperaAnalysisPage from './frontend/pages/OperaAnalysisPage'
import CachePage from './frontend/pages/CachePage'
import KnowledgeBasePage from './frontend/pages/KnowledgeBasePage'
import LearningPage from './frontend/pages/LearningPage'
import ConnectionStatusPage from './frontend/pages/ConnectionStatusPage'
import DocumentationLearningPage from './frontend/pages/DocumentationLearningPage'
import QualityDashboardPage from './frontend/pages/QualityDashboardPage'
import OperaDocsIngestionPage from './frontend/pages/OperaDocsIngestionPage'
import QueryBuilder from './frontend/components/QueryBuilder'
import Connections from './frontend/components/Connections'
import SettingsPage from './frontend/components/Settings'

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
      case 'report-builder':
        return <ReportBuilderPage />
      case 'opera-analysis':
        return <OperaAnalysisPage />
      case 'cache':
        return <CachePage />
      case 'knowledge-base':
        return <KnowledgeBasePage />
      case 'learning':
        return <LearningPage stats={learningStats} />
      case 'documentation-learning':
        return <DocumentationLearningPage />
      case 'opera-docs-ingestion':
        return <OperaDocsIngestionPage />
      case 'quality-dashboard':
        return <QualityDashboardPage />
      case 'connection-status':
        return <ConnectionStatusPage />
      case 'settings':
        return <SettingsPage />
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
      {renderTabContent()}
    </MainLayout>
  )
}

export default App
