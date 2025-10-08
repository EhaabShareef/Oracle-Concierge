import React, { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, ThumbsUp, ThumbsDown, Copy, Play, Database, Trash2, Brain, Zap, Settings, Sparkles } from 'lucide-react'

const Chat = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [useLLM, setUseLLM] = useState(true) // Default to LLM mode
  const [showSettings, setShowSettings] = useState(false)
  const [thinkingSteps, setThinkingSteps] = useState([])
  const messagesEndRef = useRef(null)
  const typewriterTimeoutRef = useRef(null)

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

  useEffect(() => {
    // Cleanup typewriter timeout on unmount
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

    // Animate thinking steps
    steps.forEach((step, index) => {
      setTimeout(() => {
        setThinkingSteps(prev => [...prev, step])
      }, index * 400)
    })
  }

  const typewriterEffect = (text, messageId, callback) => {
    let index = 0
    const speed = 15 // milliseconds per character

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

    // Clear any ongoing typewriter effect
    if (typewriterTimeoutRef.current) {
      clearTimeout(typewriterTimeoutRef.current)
    }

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
      
      // Simulate thinking process for LLM
      if (useLLM && data.toolCalls) {
        simulateThinking(data.toolCalls)
      }

      // Wait for thinking animation to complete
      const thinkingDelay = useLLM && data.toolCalls ? data.toolCalls.length * 400 + 200 : 0
      
      setTimeout(() => {
        const messageId = Date.now() + 1
        const contentText = useLLM ? (data.message || data.response) : (data.response || data.message)
        
        // Handle both LLM and traditional responses
        const botMessage = {
          id: messageId,
          type: 'bot',
          content: useLLM ? '' : contentText, // Start with empty content for typewriter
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
          useLLM: useLLM,
          thinking: thinkingSteps
        }

        setMessages(prev => [...prev, botMessage])
        setThinkingSteps([])
        setIsLoading(false)

        // Apply typewriter effect for LLM responses
        if (useLLM && contentText) {
          typewriterEffect(contentText, messageId, () => {
            // Update learning stats after typewriter completes
            if (onLearningUpdate) {
              onLearningUpdate()
            }
          })
        } else {
          // Update learning stats immediately for traditional responses
          if (onLearningUpdate) {
            onLearningUpdate()
          }
        }
      }, thinkingDelay)
      
    } catch (error) {
      setThinkingSteps([])
      setIsLoading(false)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        isError: true,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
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
        {messages.length === 1 && messages[0].id.startsWith('welcome') && (
          <div className="text-center py-12">
            <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Welcome to Query Concierge</h3>
            <p className="text-muted-foreground mb-6">Ask questions about your OPERA database in natural language</p>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Try these examples:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {exampleQueries.map((query, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(query)}
                    className="px-3 py-1 bg-accent hover:bg-accent/80 rounded-full text-sm transition-colors"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' 
                  ? 'bg-primary text-primary-foreground ml-3' 
                  : 'bg-muted text-muted-foreground mr-3'
              }`}>
                {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Content */}
              <div className={`flex-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                {/* Thinking Process (only for bot messages with LLM) */}
                {message.type === 'bot' && message.thinking && message.thinking.length > 0 && (
                  <div className="mb-2 space-y-1">
                    {message.thinking.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground opacity-70">
                        <Sparkles className="w-3 h-3" />
                        <span className="italic">{step}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className={`rounded-lg p-4 ${
                  message.type === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : message.isError
                      ? 'bg-destructive/10 text-destructive border border-destructive/20'
                      : 'bg-muted'
                }`}>
                  <div className="whitespace-pre-wrap">
                    {message.content}
                    {message.isTyping && (
                      <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse">|</span>
                    )}
                  </div>
                  
                  {/* Bot message metadata */}
                  {message.type === 'bot' && !message.isError && (
                    <div className="mt-3 space-y-2">
                      {/* LLM Info */}
                      {message.useLLM && message.provider && (
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Brain className="w-3 h-3" />
                          <span>Powered by {message.provider}</span>
                          {message.model && <span>• {message.model}</span>}
                          {message.contextDocs > 0 && <span>• {message.contextDocs} context docs</span>}
                        </div>
                      )}

                      {/* Tool Calls */}
                      {message.toolCalls && message.toolCalls.length > 0 && (
                        <div className="bg-card border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Tools Used:</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {message.toolCalls.map((tool, index) => (
                              <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* SQL Preview */}
                      {message.sqlPreview && (
                        <div className="bg-card border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Generated SQL:</span>
                            <button
                              onClick={() => copyToClipboard(message.sqlPreview)}
                              className="p-1 hover:bg-accent rounded"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                          <code className="text-xs bg-muted p-2 rounded block overflow-x-auto">
                            {message.sqlPreview}
                          </code>
                        </div>
                      )}

                      {/* Performance Metrics */}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        {message.intent && (
                          <span className="px-2 py-1 bg-accent rounded">
                            Intent: {message.intent}
                          </span>
                        )}
                        {message.oracleMs && (
                          <span>Oracle: {message.oracleMs}ms</span>
                        )}
                        {message.rowCount !== undefined && (
                          <span>Rows: {message.rowCount}</span>
                        )}
                        {message.useLLM && (
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                            AI Response
                          </span>
                        )}
                      </div>

                      {/* Feedback Buttons */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleFeedback(message.id, 'up')}
                          className="p-1 hover:bg-green-100 dark:hover:bg-green-900 rounded"
                          title="This response was helpful"
                        >
                          <ThumbsUp className="w-4 h-4 text-green-600" />
                        </button>
                        <button
                          onClick={() => handleFeedback(message.id, 'down')}
                          className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                          title="This response was not helpful"
                        >
                          <ThumbsDown className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="bg-muted rounded-lg p-4 min-w-[200px]">
                {thinkingSteps.length > 0 ? (
                  <div className="space-y-2">
                    {thinkingSteps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground animate-fade-in">
                        <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                        <span className="italic">{step}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="text-sm text-muted-foreground ml-2">Thinking...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={useLLM ? "Ask anything about your database in natural language..." : "Ask a question about your database..."}
            className="flex-1 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background"
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={clearChat}
            className="px-3 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 flex items-center space-x-1"
            title="Clear chat and start fresh"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default Chat
