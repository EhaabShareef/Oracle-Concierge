import React, { useState, useEffect } from 'react'
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Database, 
  Lightbulb, 
  Target,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUp,
  ArrowDown,
  Activity
} from 'lucide-react'

const Learning = ({ stats }) => {
  const [learningInsights, setLearningInsights] = useState([])
  const [learningLogs, setLearningLogs] = useState([])
  const [synonymLearning, setSynonymLearning] = useState([])
  const [queryPatterns, setQueryPatterns] = useState([])
  const [feedbackAnalysis, setFeedbackAnalysis] = useState({})

  useEffect(() => {
    fetchLearningData()
  }, [])

  const fetchLearningData = async () => {
    try {
      // Fetch learning insights
      const insightsResponse = await fetch('/api/learning/insights')
      if (insightsResponse.ok) {
        setLearningInsights(await insightsResponse.json())
      }

      // Fetch learning logs
      const logsResponse = await fetch('/api/learning/logs')
      if (logsResponse.ok) {
        setLearningLogs(await logsResponse.json())
      }

      // Fetch synonym learning
      const synonymsResponse = await fetch('/api/learning/synonyms')
      if (synonymsResponse.ok) {
        setSynonymLearning(await synonymsResponse.json())
      }

      // Fetch query patterns
      const patternsResponse = await fetch('/api/learning/patterns')
      if (patternsResponse.ok) {
        setQueryPatterns(await patternsResponse.json())
      }

      // Fetch feedback analysis
      const feedbackResponse = await fetch('/api/learning/feedback-analysis')
      if (feedbackResponse.ok) {
        setFeedbackAnalysis(await feedbackResponse.json())
      }

    } catch (error) {
      console.error('Failed to fetch learning data:', error)
    }
  }

  const StatCard = ({ title, value, icon: Icon, trend, description }) => (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      {trend && (
        <div className={`flex items-center mt-2 text-sm ${
          trend > 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {trend > 0 ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
          {Math.abs(trend)}% from last week
        </div>
      )}
    </div>
  )

  const LearningInsight = ({ insight }) => (
    <div className="bg-card border rounded-lg p-4 learning-pulse">
      <div className="flex items-start space-x-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <Lightbulb className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-medium mb-1">{insight.title}</h4>
          <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>Confidence: {Math.round(insight.confidence * 100)}%</span>
            <span>Impact: {insight.impact}</span>
          </div>
        </div>
      </div>
    </div>
  )

  const LearningLog = ({ log }) => (
    <div className="bg-card border rounded-lg p-4 chat-message">
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${
          log.type === 'synonym' ? 'bg-green-100 dark:bg-green-900' :
          log.type === 'pattern' ? 'bg-blue-100 dark:bg-blue-900' :
          log.type === 'feedback' ? 'bg-yellow-100 dark:bg-yellow-900' :
          'bg-gray-100 dark:bg-gray-900'
        }`}>
          {log.type === 'synonym' ? <Users className="w-4 h-4 text-green-600" /> :
           log.type === 'pattern' ? <Database className="w-4 h-4 text-blue-600" /> :
           log.type === 'feedback' ? <Target className="w-4 h-4 text-yellow-600" /> :
           <Activity className="w-4 h-4 text-gray-600" />}
        </div>
        <div className="flex-1">
          <h4 className="font-medium mb-1">{log.title}</h4>
          <p className="text-sm text-muted-foreground mb-2">{log.description}</p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>{new Date(log.timestamp).toLocaleString()}</span>
            <span>Weight: {log.weight || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <Brain className="w-8 h-8 text-primary" />
        <div>
          <h2 className="text-2xl font-bold">AI Learning Dashboard</h2>
          <p className="text-muted-foreground">Monitor how the system learns from your interactions</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Queries"
          value={stats.totalQueries || 0}
          icon={Database}
          description="Queries processed"
          trend={12}
        />
        <StatCard
          title="Learned Synonyms"
          value={stats.learnedSynonyms || 0}
          icon={Users}
          description="New aliases learned"
          trend={8}
        />
        <StatCard
          title="Feedback Score"
          value={`${stats.accuracyRate || 0}%`}
          icon={Target}
          description="Positive feedback rate"
          trend={5}
        />
        <StatCard
          title="Active Patterns"
          value={queryPatterns.length}
          icon={BarChart3}
          description="Query patterns recognized"
          trend={15}
        />
      </div>

      {/* Learning Insights */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <span>Recent Learning Insights</span>
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {learningInsights.length > 0 ? (
            learningInsights.map((insight, index) => (
              <LearningInsight key={index} insight={insight} />
            ))
          ) : (
            <div className="col-span-2 bg-card border rounded-lg p-8 text-center">
              <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="font-medium mb-2">No Learning Insights Yet</h4>
              <p className="text-muted-foreground">Start asking questions to see AI learning insights</p>
            </div>
          )}
        </div>
      </div>

      {/* Learning Logs */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Clock className="w-5 h-5 text-blue-500" />
          <span>Learning Activity Log</span>
        </h3>
        
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {learningLogs.length > 0 ? (
            learningLogs.map((log, index) => (
              <LearningLog key={index} log={log} />
            ))
          ) : (
            <div className="bg-card border rounded-lg p-8 text-center">
              <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="font-medium mb-2">No Learning Activity Yet</h4>
              <p className="text-muted-foreground">Learning logs will appear here as you interact with the system</p>
            </div>
          )}
        </div>
      </div>

      {/* Synonym Learning */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Users className="w-5 h-5 text-green-500" />
          <span>Learned Synonyms</span>
        </h3>
        
        <div className="bg-card border rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {synonymLearning.length > 0 ? (
              synonymLearning.map((synonym, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div>
                    <span className="font-medium">{synonym.alias}</span>
                    <span className="text-muted-foreground ml-2">→</span>
                    <span className="text-muted-foreground ml-2">{synonym.target_id}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Weight: {synonym.weight}</span>
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-8">
                <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No synonyms learned yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Query Patterns */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-purple-500" />
          <span>Recognized Query Patterns</span>
        </h3>
        
        <div className="bg-card border rounded-lg p-4">
          <div className="space-y-3">
            {queryPatterns.length > 0 ? (
              queryPatterns.map((pattern, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <div>
                    <span className="font-medium">{pattern.template_name}</span>
                    <p className="text-sm text-muted-foreground">Used {pattern.usage_count} times</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">Active</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No query patterns recognized yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Analysis */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Target className="w-5 h-5 text-orange-500" />
          <span>Feedback Analysis</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-medium">Positive Feedback</span>
            </div>
            <p className="text-2xl font-bold text-green-600">
              {feedbackAnalysis.positive || 0}
            </p>
            <p className="text-sm text-muted-foreground">Helpful responses</p>
          </div>
          
          <div className="bg-card border rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <XCircle className="w-5 h-5 text-red-500" />
              <span className="font-medium">Negative Feedback</span>
            </div>
            <p className="text-2xl font-bold text-red-600">
              {feedbackAnalysis.negative || 0}
            </p>
            <p className="text-sm text-muted-foreground">Unhelpful responses</p>
          </div>
          
          <div className="bg-card border rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Accuracy Rate</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {feedbackAnalysis.accuracyRate || 0}%
            </p>
            <p className="text-sm text-muted-foreground">Overall satisfaction</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Learning
