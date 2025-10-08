import React, { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, ThumbsUp, ThumbsDown, Copy, Play, Database, Trash2, Brain, Zap, Settings } from 'lucide-react'

const ChatPage = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [useLLM, setUseLLM] = useState(true) // Default to LLM mode
  const [showSettings, setShowSettings] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Clear any existing messages and initialize with welcome message only
    setMessages([])
    
    // Use setTimeout to ensure state is cleared before setting welcome message
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        type: 'bot',
        content: useLLM 
          ? 'Hello! I\'m your AI-powered Query Concierge. I can help you explore your OPERA database with intelligent natural language understanding. What would you like to know?'
          : 'Hello! I\'m your Query Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }, [useLLM])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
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

    try {
      // Choose endpoint and request body based on LLM mode
      const endpoint = useLLM ? '/api/chat-llm' : '/api/ask'
      const requestBody = useLLM ? { text: input } : { question: input }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      const data = await response.json()
      
      // Handle both LLM and traditional responses
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: useLLM ? (data.message || data.response) : (data.response || data.message),
        sqlPreview: data.sql,
        intent: data.intent,
        oracleMs: data.oracleMs,
        rowCount: data.rowCount,
        timestamp: new Date(),
        chatLogId: data.chatLogId,
        // LLM-specific fields
        toolCalls: data.toolCalls || [],
        toolResults: data.toolResults || [],
        provider: data.provider,
        model: data.model,
        contextDocs: data.contextDocs,
        sessionId: data.sessionId,
        useLLM: useLLM
      }

      setMessages(prev => [...prev, botMessage])
      
      // Update learning stats
      if (onLearningUpdate) {
        onLearningUpdate()
      }
      
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        isError: true,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFeedback = async (messageId, verdict) => {
    try {
      const message = messages.find(m => m.id === messageId)
      if (!message || !message.chatLogId) return

      await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatLogId: message.chatLogId,
          verdict: verdict
        }),
      })

      // Update learning stats
      if (onLearningUpdate) {
        onLearningUpdate()
      }

    } catch (error) {
      console.error('Failed to submit feedback:', error)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const clearChat = () => {
    setMessages([])
    
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        type: 'bot',
        content: useLLM 
          ? 'Hello! I\'m your AI-powered Query Concierge. I can help you explore your OPERA database with intelligent natural language understanding. What would you like to know?'
          : 'Hello! I\'m your Query Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }

  const exampleQueries = useLLM ? [
    "What tables contain customer information?",
    "Show me the structure of the guests table",
    "Find all tables related to reservations and bookings",
    "How are guests connected to their reservations?",
    "Generate a SQL query to find active reservations"
  ] : [
    "What tables contain customer information?",
    "Show me columns in the reservations table",
    "Find tables related to payments",
    "List all tables in the OPERA schema",
    "What are the relationships between orders and customers?"
  ]

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      {/* Header with Settings */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Database className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-lg font-semibold">Query Concierge</h2>
            <p className="text-sm text-muted-foreground">
              {useLLM ? 'AI-Powered Database Assistant' : 'Traditional Database Assistant'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* LLM Toggle */}
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-muted-foreground" />
            <label className="text-sm font-medium">Traditional</label>
            <button
              onClick={() => setUseLLM(!useLLM)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                useLLM ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  useLLM ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <label className="text-sm font-medium">AI-Powered</label>
          </div>
          
          {/* Settings Button */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="p-4 border-b border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span className="text-sm font-medium">Current Mode:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  useLLM 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'bg-muted text-muted-foreground border border-border'
                }`}>
                  {useLLM ? 'AI-Powered (LLM)' : 'Traditional'}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {useLLM 
                  ? 'Uses Ollama + Llama 3.1 for intelligent responses'
                  : 'Uses traditional intent-based responses'
                }
              </div>
            </div>
            <button
              onClick={() => setShowSettings(false)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-4 ${
                message.type === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : message.isError
                  ? 'bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100'
                  : 'bg-card border border-border'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                {message.type === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {message.type === 'user' ? 'You' : 'Query Concierge'}
                </span>
                {message.useLLM && message.type === 'bot' && (
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                    AI Response
                  </span>
                )}
                <span className="text-xs opacity-70">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>

              <div className="whitespace-pre-wrap">{message.content}</div>

              {/* LLM-specific information */}
              {message.useLLM && message.type === 'bot' && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  {(message.provider || message.model) && (
                    <div className="text-xs text-muted-foreground mb-2">
                      <span className="font-medium">Provider:</span> {message.provider || 'Ollama'} | 
                      <span className="font-medium ml-1">Model:</span> {message.model || 'Llama 3.1'}
                    </div>
                  )}
                  
                  {message.contextDocs && message.contextDocs.length > 0 && (
                    <div className="text-xs text-muted-foreground mb-2">
                      <span className="font-medium">Context:</span> {message.contextDocs.length} documents referenced
                    </div>
                  )}

                  {message.toolCalls && message.toolCalls.length > 0 && (
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Tools used:</span> {message.toolCalls.map(tc => tc.tool).join(', ')}
                    </div>
                  )}
                </div>
              )}

              {/* SQL Preview */}
              {message.sqlPreview && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Generated SQL:</span>
                    <button
                      onClick={() => copyToClipboard(message.sqlPreview)}
                      className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>
                  <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">
                    {message.sqlPreview}
                  </pre>
                </div>
              )}

              {/* Execution Stats */}
              {(message.oracleMs || message.rowCount !== undefined) && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    {message.oracleMs && (
                      <span>Execution: {message.oracleMs}ms</span>
                    )}
                    {message.rowCount !== undefined && (
                      <span>Rows: {message.rowCount}</span>
                    )}
                  </div>
                </div>
              )}

              {/* Feedback buttons for bot messages */}
              {message.type === 'bot' && message.chatLogId && !message.isError && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">Was this helpful?</span>
                    <button
                      onClick={() => handleFeedback(message.id, 'positive')}
                      className="p-1 hover:bg-green-100 dark:hover:bg-green-900 rounded"
                      title="Helpful"
                    >
                      <ThumbsUp className="w-3 h-3 text-green-600" />
                    </button>
                    <button
                      onClick={() => handleFeedback(message.id, 'negative')}
                      className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                      title="Not helpful"
                    >
                      <ThumbsDown className="w-3 h-3 text-red-600" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Bot className="w-4 h-4" />
                <span className="text-sm">Query Concierge is thinking...</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Example Queries */}
      {messages.length === 1 && messages[0].id.startsWith('welcome') && (
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="mb-3">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Try asking:
            </h3>
            <div className="flex flex-wrap gap-2">
              {exampleQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => setInput(query)}
                  className="text-xs px-3 py-1 bg-background border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Form */}
      <div className="p-4 border-t border-border">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={useLLM ? "Ask me anything about your OPERA database..." : "Ask about tables, columns, or data..."}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
        
        {/* Clear Chat Button */}
        {messages.length > 1 && (
          <div className="mt-2 flex justify-end">
            <button
              onClick={clearChat}
              className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear chat</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatPage
