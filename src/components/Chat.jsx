import React, { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, ThumbsUp, ThumbsDown, Copy, Play, Database, Trash2 } from 'lucide-react'

const Chat = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Clear any existing messages and initialize with welcome message only
    setMessages([])
    
    // Use setTimeout to ensure state is cleared before setting welcome message
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome-' + Date.now(),
        type: 'bot',
        content: 'Hello! I\'m your Query Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }, [])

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
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: input }),
      })

      const data = await response.json()
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.response || data.message,
        sqlPreview: data.sql,
        intent: data.intent,
        oracleMs: data.oracleMs,
        rowCount: data.rowCount,
        timestamp: new Date(),
        chatLogId: data.chatLogId
      }

      setMessages(prev => [...prev, botMessage])
      
      // Update learning stats
      if (onLearningUpdate) {
        onLearningUpdate()
      }
      
    } catch (error) {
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
        content: 'Hello! I\'m your Query Concierge. I can help you explore your OPERA database by answering questions about tables, columns, and data. What would you like to know?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }, 0)
  }

  const exampleQueries = [
    "What tables contain customer information?",
    "Show me columns in the reservations table",
    "Find tables related to payments",
    "List all tables in the OPERA schema",
    "What are the relationships between orders and customers?"
  ]

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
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
                <div className={`rounded-lg p-4 ${
                  message.type === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : message.isError
                      ? 'bg-destructive/10 text-destructive border border-destructive/20'
                      : 'bg-muted'
                }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  
                  {/* Bot message metadata */}
                  {message.type === 'bot' && !message.isError && (
                    <div className="mt-3 space-y-2">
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
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="text-sm text-muted-foreground ml-2">Thinking...</span>
                </div>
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
            placeholder="Ask a question about your database..."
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
