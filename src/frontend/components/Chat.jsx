import React, { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, ThumbsUp, ThumbsDown, Copy, Play, Database, Trash2, Brain, Zap, Settings, Sparkles, Menu, MessageSquare, Plus, RefreshCw, Download, Share2 } from 'lucide-react'
import ChatHistory from './ChatHistory'

const Chat = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [useLLM, setUseLLM] = useState(true)
  const [showSettings, setShowSettings] = useState(false)
  const [showHistory, setShowHistory] = useState(true)
  const [currentSessionId, setCurrentSessionId] = useState(null)
  const [thinkingSteps, setThinkingSteps] = useState([])
  const messagesEndRef = useRef(null)
  const typewriterTimeoutRef = useRef(null)

  // OPERA Database Dashboard Stats
  const dashboardStats = {
    totalQueries: 127,
    activeConnections: 3,
    tablesTotal: 156,
    tablesAnalyzed: 89,
    tablesCached: 67,
    weeklyQueries: 45,
    monthlyQueries: 127,
    monthlyGoals: 5,
    completedGoals: 3
  }

  useEffect(() => {
    setMessages([])
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        type: 'bot',
        content: useLLM 
          ? 'Hello! I\'m your AI-powered Oracle Concierge. I can help you explore your OPERA database with intelligent natural language understanding. What would you like to know?'
          : 'Hello! I\'m your Oracle Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }, [useLLM])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    return () => {
      if (typewriterTimeoutRef.current) {
        clearTimeout(typewriterTimeoutRef.current)
      }
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const simulateThinking = (toolCalls) => {
    if (!useLLM || !toolCalls || toolCalls.length === 0) return

    const steps = []
    if (toolCalls.includes('schemaSearch')) {
      steps.push('🔍 Searching database schema...')
    }
    if (toolCalls.includes('getTableInfo')) {
      steps.push('📊 Analyzing table structure...')
    }
    if (toolCalls.includes('getColumnInfo')) {
      steps.push('📋 Examining column details...')
    }
    if (toolCalls.includes('searchRelationships')) {
      steps.push('🔗 Finding table relationships...')
    }
    if (toolCalls.includes('planSQL')) {
      steps.push('⚙️ Planning SQL query...')
    }
    if (toolCalls.includes('executeSQL')) {
      steps.push('▶️ Executing query...')
    }
    if (toolCalls.includes('getLearningInsights')) {
      steps.push('💡 Gathering insights...')
    }

    steps.forEach((step, index) => {
      setTimeout(() => {
        setThinkingSteps(prev => [...prev, step])
      }, index * 400)
    })
  }

  const typewriterEffect = (text, messageId, callback) => {
    let index = 0
    const speed = 15

    const type = () => {
      if (index < text.length) {
        setMessages(prev => prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, content: text.substring(0, index + 1), isTyping: true }
            : msg
        ))
        index++
        typewriterTimeoutRef.current = setTimeout(type, speed)
      } else {
        setMessages(prev => prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, isTyping: false }
            : msg
        ))
        if (callback) callback()
      }
    }
    type()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setThinkingSteps([])

    try {
      const endpoint = useLLM ? '/api/chat-llm' : '/api/ask'
      const requestBody = useLLM 
        ? { text: input, sessionId: currentSessionId }
        : { text: input }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (useLLM && data.toolCalls) {
        simulateThinking(data.toolCalls)
      }

      // Update session ID if provided
      if (data.sessionId && data.sessionId !== currentSessionId) {
        setCurrentSessionId(data.sessionId)
      }

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.message || data.response || 'Sorry, I couldn\'t process your request.',
        timestamp: new Date(),
        ...(useLLM && {
          provider: data.provider,
          model: data.model,
          contextDocs: data.contextDocs,
          toolCalls: data.toolCalls,
          toolResults: data.toolResults,
          sessionId: data.sessionId
        })
      }

      if (useLLM) {
        setMessages(prev => [...prev, botMessage])
        // Start typewriter effect
        setTimeout(() => {
          typewriterEffect(botMessage.content, botMessage.id)
        }, 1000)
      } else {
        setMessages(prev => [...prev, botMessage])
      }

      if (onLearningUpdate) {
        onLearningUpdate()
      }

    } catch (error) {
      console.error('Error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setThinkingSteps([])
    }
  }

  const clearChat = () => {
    setMessages([])
    setCurrentSessionId(null)
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        type: 'bot',
        content: useLLM 
          ? 'Hello! I\'m your AI-powered Oracle Concierge. I can help you explore your OPERA database with intelligent natural language understanding. What would you like to know?'
          : 'Hello! I\'m your Oracle Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }

  const handleNewChat = () => {
    clearChat()
  }

  const loadSession = async (sessionId) => {
    try {
      const response = await fetch(`/api/chat-sessions/${sessionId}`)
      if (response.ok) {
        const data = await response.json()
        if (data.messages && data.messages.length > 0) {
          const formattedMessages = data.messages.map(msg => ({
            id: msg.id,
            type: msg.message_role === 'user' ? 'user' : 'bot',
            content: msg.message_content || msg.user_text || 'No content',
            timestamp: new Date(msg.ts),
            toolCalls: msg.tool_calls,
            qualityScore: msg.quality_score
          }))
          setMessages(formattedMessages)
          setCurrentSessionId(sessionId)
        }
      }
    } catch (error) {
      console.error('Failed to load session:', error)
    }
  }

  const exampleQueries = useLLM ? [
    "Show me all reservation tables and their relationships",
    "What are the most important operational tables in OPERA?",
    "Generate a query to find guest check-ins from last week",
    "Explain the difference between RESERVATION_NAME and GUESTS tables"
  ] : [
    "What tables contain reservation information?",
    "Show me columns in the GUESTS table",
    "Find tables related to payments",
    "What is the structure of ROOMS table?"
  ]

  const ProgressCircle = ({ progress, total, label, size = 60 }) => {
    const circumference = 2 * Math.PI * (size / 2 - 5)
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (progress / total) * circumference

    return (
      <div className="progress-circle" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 5}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-200"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 5}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="text-black"
            strokeLinecap="round"
          />
        </svg>
        <div className="progress-text">
          <div className="text-center">
            <div className="text-lg font-bold">{progress}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full">
      {/* Chat History Sidebar */}
      {showHistory && (
        <ChatHistory 
          currentSessionId={currentSessionId}
          onSelectSession={loadSession}
          onNewChat={handleNewChat}
        />
      )}

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col ${showHistory ? 'ml-0' : ''}`}>
        {/* Header */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-black">OPERA Database Overview</h1>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="bento-grid flex-1">
          {/* Overall Stats Card - Large */}
          <div className="glass-card-dark p-6 col-span-2 row-span-2 min-h-[400px]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-semibold text-white">Database Performance</h2>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Share2 className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Settings className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-12 mb-12">
              <div className="flex flex-col justify-center">
                <div className="text-5xl font-bold text-white mb-2">{dashboardStats.totalQueries}</div>
                <div className="text-sm text-white/70">Database queries executed</div>
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-5xl font-bold text-white mb-2">{dashboardStats.activeConnections}</div>
                <div className="text-sm text-white/70">Active database connections</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-12">
              <ProgressCircle progress={dashboardStats.tablesTotal} total={dashboardStats.tablesTotal} label="Total Tables" size={80} color="white" />
              <ProgressCircle progress={dashboardStats.tablesAnalyzed} total={dashboardStats.tablesTotal} label="Analyzed" size={80} color="white" />
              <ProgressCircle progress={dashboardStats.tablesCached} total={dashboardStats.tablesTotal} label="Cached" size={80} color="white" />
            </div>
          </div>

          {/* Weekly Progress Card */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Weekly Query Activity</h3>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-black rounded-full"></div>
                <span className="text-sm text-gray-600">Database Queries</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                <span className="text-sm text-gray-600">Schema Analysis</span>
              </div>
            </div>

            {/* Simple line chart representation */}
            <div className="h-32 relative">
              <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-between">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                  <div key={day} className="flex flex-col items-center space-y-2">
                    <div className="flex flex-col space-y-1">
                      <div 
                        className="w-2 bg-black rounded-t"
                        style={{ height: `${20 + (index * 8) + (index === 5 ? 15 : 0)}px` }}
                      ></div>
                      <div 
                        className="w-2 bg-gray-400 rounded-t"
                        style={{ height: `${15 + (index * 5)}px` }}
                      ></div>
                    </div>
                    <div className={`text-xs font-medium ${index === 5 ? 'bg-black text-white rounded-full w-6 h-6 flex items-center justify-center' : 'text-gray-600'}`}>
                      {day}
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute top-4 right-4 text-sm font-medium text-green-600">
                +{dashboardStats.weeklyQueries} queries
              </div>
            </div>
          </div>

          {/* Month Progress Card */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Monthly Performance</h3>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Database className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="text-sm text-gray-600 mb-4">
              {dashboardStats.monthlyQueries} total queries this month
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-black rounded-full"></div>
                <span className="text-sm text-gray-600">Database Queries</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                <span className="text-sm text-gray-600">Schema Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                <span className="text-sm text-gray-600">Cache Hits</span>
              </div>
            </div>

            <div className="flex items-center justify-center mb-4">
              <ProgressCircle progress={dashboardStats.tablesAnalyzed} total={dashboardStats.tablesTotal} label="Tables Analyzed" size={80} />
            </div>

            <div className="flex items-center justify-between">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-gray-600" />
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download Report</span>
              </button>
            </div>
          </div>

          {/* Database Goals Card */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Database Goals:</h3>
              <div className="flex items-center space-x-2">
                <div className="text-sm font-medium">{dashboardStats.completedGoals}/{dashboardStats.monthlyGoals}</div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { text: "Complete schema analysis", completed: true },
                { text: "Optimize query performance", completed: false },
                { text: "Update documentation", completed: false },
                { text: "Implement new caching strategy", completed: false },
                { text: "Train AI models on new data", completed: false }
              ].map((goal, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    goal.completed ? 'bg-black border-black' : 'border-gray-300'
                  }`}>
                    {goal.completed && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <span className={`text-sm ${goal.completed ? 'text-black' : 'text-gray-500'}`}>
                    {goal.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Database Tasks Card */}
          <div className="glass-card p-6 bento-card-wide">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Active Database Tasks (2)</h3>
              <button className="text-sm text-gray-600 hover:text-black transition-colors">
                View all tasks >
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="glass-card p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Database className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-medium">Schema optimization in progress</span>
                </div>
                <div className="text-xs text-gray-500 mb-2">In Progress</div>
                <div className="flex items-center justify-between">
                  <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <Bell className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="glass-card p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Activity className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-medium">Cache refresh scheduled</span>
                </div>
                <div className="text-xs text-gray-500 mb-2">Scheduled</div>
                <div className="flex items-center justify-between">
                  <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <Bell className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="glass-card p-4 border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-gray-400 transition-colors">
                <div className="text-center">
                  <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <span className="text-sm text-gray-500">Add task</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Database Projects Card */}
          <div className="glass-card-dark p-6 bento-card-wide">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Recent Database Projects</h3>
              <div className="flex items-center space-x-2">
                <select className="bg-black/50 text-white text-sm rounded px-2 py-1 border border-white/20">
                  <option>Sort by</option>
                </select>
                <div className="flex space-x-1">
                  <button className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Database className="w-4 h-4 text-white" />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Menu className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { title: "OPERA Schema Analysis", status: "In progress", progress: "3/5", description: "Analyzing table relationships and optimizing query performance" },
                { title: "RAG System Implementation", status: "Completed", progress: "1/1", description: "Successfully implemented retrieval-augmented generation" },
                { title: "Vector Database Setup", status: "In progress", progress: "2/8", description: "Setting up embeddings and vector search capabilities" }
              ].map((project, index) => (
                <div key={index} className="bg-black/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-sm text-white">{project.status}</span>
                  </div>
                  <h4 className="text-white font-medium mb-2">{project.title}</h4>
                  {project.description && (
                    <p className="text-white/70 text-xs mb-3">{project.description}</p>
                  )}
                  <div className="flex items-center justify-center">
                    <ProgressCircle progress={parseInt(project.progress.split('/')[0])} total={parseInt(project.progress.split('/')[1])} label={project.progress} size={50} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Input Area */}
        <div className="glass-card p-6 mt-6">
          <form onSubmit={handleSubmit} className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={useLLM ? "Ask me anything about your OPERA database..." : "Enter your database query..."}
                className="input-modern pr-12"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setUseLLM(!useLLM)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${
                  useLLM ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'
                }`}
                title={useLLM ? 'Switch to Traditional Mode' : 'Switch to AI Mode'}
              >
                {useLLM ? <Brain className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
              </button>
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Chat