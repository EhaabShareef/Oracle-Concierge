import React, { useState, useEffect } from 'react'
import { Brain, TrendingUp, Clock, Zap, BarChart3, Filter, Download, RefreshCw, ThumbsUp, ThumbsDown } from 'lucide-react'

const LearningPage = () => {
  const [learningStats, setLearningStats] = useState({
    totalQueries: 0,
    learnedSynonyms: 0,
    feedbackCount: 0,
    accuracyRate: 0,
    totalTokens: 0,
    averageResponseTime: 0
  })
  const [recentQueries, setRecentQueries] = useState([])
  const [filteredQueries, setFilteredQueries] = useState([])
  const [timeRange, setTimeRange] = useState('7d')
  const [queryType, setQueryType] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchLearningData()
  }, [])

  useEffect(() => {
    filterQueries()
  }, [timeRange, queryType, recentQueries])

  const fetchLearningData = async () => {
    setIsLoading(true)
    try {
      const [statsResponse, queriesResponse] = await Promise.all([
        fetch('/api/learning/stats'),
        fetch('/api/learning/queries')
      ])

      if (statsResponse.ok) {
        const stats = await statsResponse.json()
        setLearningStats(stats)
      }

      if (queriesResponse.ok) {
        const queries = await queriesResponse.json()
        setRecentQueries(queries.queries || [])
      }
    } catch (error) {
      console.error('Failed to fetch learning data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterQueries = () => {
    let filtered = recentQueries

    // Filter by time range
    const now = new Date()
    const timeRanges = {
      '1d': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000,
      '90d': 90 * 24 * 60 * 60 * 1000
    }

    if (timeRange !== 'all') {
      const cutoff = new Date(now.getTime() - timeRanges[timeRange])
      filtered = filtered.filter(query => new Date(query.timestamp) >= cutoff)
    }

    // Filter by query type
    if (queryType !== 'all') {
      filtered = filtered.filter(query => query.useLLM === (queryType === 'llm'))
    }

    setFilteredQueries(filtered)
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  const formatDuration = (ms) => {
    if (ms < 1000) return `${ms}ms`
    return `${(ms / 1000).toFixed(1)}s`
  }

  const getIntentColor = (intent) => {
    const colors = {
      'find_table': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'find_columns': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'find_by_column': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'run_select': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'describe_rel': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'error': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    }
    return colors[intent] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }

  const exportQueries = () => {
    const dataStr = JSON.stringify(filteredQueries, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `learning-queries-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Brain className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Learning Analytics</h2>
            <p className="text-muted-foreground">Monitor AI learning progress and query patterns</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={exportQueries}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button
            onClick={fetchLearningData}
            disabled={isLoading}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Queries</p>
              <p className="text-2xl font-bold">{learningStats.totalQueries.toLocaleString()}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Accuracy Rate</p>
              <p className="text-2xl font-bold">{(learningStats.accuracyRate * 100).toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Tokens</p>
              <p className="text-2xl font-bold">{learningStats.totalTokens.toLocaleString()}</p>
            </div>
            <Zap className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Response Time</p>
              <p className="text-2xl font-bold">{formatDuration(learningStats.averageResponseTime)}</p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filters:</span>
          </div>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1d">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="all">All time</option>
          </select>

          <select
            value={queryType}
            onChange={(e) => setQueryType(e.target.value)}
            className="px-3 py-1 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Queries</option>
            <option value="llm">LLM Queries</option>
            <option value="traditional">Traditional Queries</option>
          </select>

          <div className="text-sm text-muted-foreground">
            Showing {filteredQueries.length} of {recentQueries.length} queries
          </div>
        </div>
      </div>

      {/* Recent Queries Table */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold">Recent Queries</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left p-3 font-medium">Timestamp</th>
                <th className="text-left p-3 font-medium">Query</th>
                <th className="text-left p-3 font-medium">Intent</th>
                <th className="text-left p-3 font-medium">Type</th>
                <th className="text-left p-3 font-medium">Response Time</th>
                <th className="text-left p-3 font-medium">Tokens</th>
                <th className="text-left p-3 font-medium">Feedback</th>
              </tr>
            </thead>
            <tbody>
              {filteredQueries.map((query, index) => (
                <tr key={index} className="border-t border-border hover:bg-muted/20">
                  <td className="p-3 text-sm text-muted-foreground">
                    {formatTimestamp(query.timestamp)}
                  </td>
                  <td className="p-3">
                    <div className="max-w-xs truncate" title={query.userText}>
                      {query.userText}
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getIntentColor(query.intent)}`}>
                      {query.intent}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      query.useLLM 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {query.useLLM ? 'LLM' : 'Traditional'}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-muted-foreground">
                    {formatDuration(query.oracleMs || 0)}
                  </td>
                  <td className="p-3 text-sm text-muted-foreground">
                    {query.tokenCount || '-'}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-1">
                      {query.feedback === 'positive' && (
                        <ThumbsUp className="w-4 h-4 text-green-500" />
                      )}
                      {query.feedback === 'negative' && (
                        <ThumbsDown className="w-4 h-4 text-red-500" />
                      )}
                      {!query.feedback && (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredQueries.length === 0 && (
          <div className="text-center py-8">
            <Brain className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No Queries Found</h3>
            <p className="text-muted-foreground">
              No queries match your current filters
            </p>
          </div>
        )}
      </div>

      {/* Learning Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Learning Progress</h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Synonym Learning</span>
                <span className="text-sm text-muted-foreground">{learningStats.learnedSynonyms}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (learningStats.learnedSynonyms / Math.max(1, learningStats.totalQueries)) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">User Feedback</span>
                <span className="text-sm text-muted-foreground">{learningStats.feedbackCount}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (learningStats.feedbackCount / Math.max(1, learningStats.totalQueries)) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Average Response Time</span>
              <span className="font-medium">{formatDuration(learningStats.averageResponseTime)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Token Usage</span>
              <span className="font-medium">{learningStats.totalTokens.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">LLM vs Traditional</span>
              <span className="font-medium">
                {recentQueries.filter(q => q.useLLM).length} / {recentQueries.filter(q => !q.useLLM).length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningPage
