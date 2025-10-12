import React, { useState, useEffect } from 'react';
import { Database, Brain, History, Menu, X, Plus } from 'lucide-react';
import { Message, MessageContent } from '../components/ai/Message';
import { Response } from '../components/ai/Response';
import { Conversation, ConversationContent } from '../components/ai/Conversation';
import { PromptInput } from '../components/ai/PromptInput';
import { Sources } from '../components/ai/Sources';
import { Actions } from '../components/ai/Actions';
import { Tool } from '../components/ai/Tool';
import { Suggestions } from '../components/ai/Suggestions';
import { TypingIndicator } from '../components/ai/Loader';
import ChatHistory from '../components/ChatHistory';

const ChatPage = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  // Welcome message on mount
  useEffect(() => {
    const welcomeMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: 'Hello! I\'m **OracleConcierge**, your AI-powered assistant for the OPERA database.\n\nI use advanced **semantic search** with vector embeddings to find the most relevant information from 5,875+ OPERA documentation files.\n\nTry asking me about reservations, guest profiles, or any OPERA operations!',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: 'user-' + Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    // Add loading message
    const loadingMessage = {
      id: 'loading-' + Date.now(),
      role: 'assistant',
      content: '',
      isLoading: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, loadingMessage]);

    try {
      const response = await fetch('/api/chat-llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text: currentInput, 
          sessionId: currentSessionId 
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Update session ID
      if (data.sessionId && data.sessionId !== currentSessionId) {
        setCurrentSessionId(data.sessionId);
      }

      // Remove loading message and add real response
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== loadingMessage.id);
        return [
          ...filtered,
          {
            id: 'bot-' + Date.now(),
            role: 'assistant',
            content: data.message || data.response || 'Sorry, I couldn\'t process your request.',
            timestamp: new Date(),
            contextDocs: data.contextDocs || [],
            toolCalls: data.toolCalls || [],
            toolResults: data.toolResults || {},
            provider: data.provider,
            model: data.model,
            sessionId: data.sessionId
          }
        ];
      });

      // Update learning stats
      if (onLearningUpdate) {
        onLearningUpdate();
      }

    } catch (error) {
      console.error('Error sending message:', error);
      
      // Remove loading message and add error
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== loadingMessage.id);
        return [
          ...filtered,
          {
            id: 'error-' + Date.now(),
            role: 'assistant',
            content: '❌ Sorry, I encountered an error. Please try again.',
            timestamp: new Date(),
            isError: true
          }
        ];
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleFeedback = async (messageId, isPositive) => {
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messageId,
          isPositive,
          sessionId: currentSessionId
        })
      });

      if (onLearningUpdate) {
        onLearningUpdate();
      }
    } catch (error) {
      console.error('Failed to submit feedback:', error);
    }
  };

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
  };

  // Suggested prompts
  const suggestions = [
    'How to create a reservation with sharers?',
    'What are the 1099 reporting settings?',
    'Show me guest profile tables',
    'How do I check in a guest?',
    'Explain the reservation workflow'
  ];

  const handleSelectSession = async (sessionId) => {
    try {
      const response = await fetch(`/api/chat-sessions/${sessionId}`);
      if (response.ok) {
        const data = await response.json();
        setCurrentSessionId(sessionId);
        
        // Convert session messages to our format
        const sessionMessages = data.messages.map(msg => ({
          id: msg.id,
          role: msg.role,
          content: msg.content,
          timestamp: new Date(msg.created_at),
          contextDocs: msg.metadata?.contextDocs || [],
          toolCalls: msg.metadata?.toolCalls || []
        }));
        
        setMessages(sessionMessages);
        setShowHistory(false);
      }
    } catch (error) {
      console.error('Error loading session:', error);
    }
  };

  const handleNewChat = () => {
    setCurrentSessionId(null);
    const welcomeMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: 'Hello! I\'m **OracleConcierge**, your AI-powered assistant for the OPERA database.\n\nI use advanced **semantic search** with vector embeddings to find the most relevant information from 5,875+ OPERA documentation files.\n\nTry asking me about reservations, guest profiles, or any OPERA operations!',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    setShowHistory(false);
  };

  return (
    <div className="flex h-full bg-background">
      {/* Chat History Sidebar */}
      {showHistory && (
        <div className="w-80 border-r border-border bg-card/50 dark:bg-neutral-900/50 backdrop-blur-sm">
          <ChatHistory
            currentSessionId={currentSessionId}
            onSelectSession={handleSelectSession}
            onNewChat={handleNewChat}
          />
        </div>
      )}
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="flex-shrink-0 border-b border-border bg-card/50 dark:bg-neutral-900/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-2 rounded-lg hover:bg-muted dark:hover:bg-neutral-800 text-muted-foreground dark:text-neutral-400 hover:text-foreground dark:hover:text-neutral-200 transition-colors"
                >
                  {showHistory ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
                
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">OracleConcierge</h2>
                  <p className="text-xs text-muted-foreground">AI-Powered OPERA Assistant • Vector Search Active</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleNewChat}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span className="text-sm">New Chat</span>
                </button>
                
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-500 dark:text-green-400">5,875 docs</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* Conversation */}
      <Conversation>
        <ConversationContent className="bg-transparent">
          {messages.map((message) => (
            <Message 
              key={message.id} 
              from={message.role}
            >
              <MessageContent>
                {/* User messages */}
                {message.role === 'user' && (
                  <div className="text-foreground leading-relaxed">
                    {message.content}
                  </div>
                )}
                
                {/* Assistant loading */}
                {message.role === 'assistant' && message.isLoading && (
                  <TypingIndicator />
                )}
                
                {/* Assistant response */}
                {message.role === 'assistant' && !message.isLoading && (
                  <>
                    {/* Tool Calls */}
                    {message.toolCalls && message.toolCalls.length > 0 && (
                      <div className="space-y-2 mb-4">
                        {message.toolCalls.map((tool, idx) => (
                          <Tool
                            key={idx}
                            name={typeof tool === 'string' ? tool : tool.tool}
                            status="complete"
                            args={typeof tool === 'object' ? tool.args : {}}
                            result={message.toolResults?.[typeof tool === 'string' ? tool : tool.tool]}
                          />
                        ))}
                      </div>
                    )}
                    
                    {/* Main Response */}
                    <Response isStreaming={message.isTyping}>
                      {message.content}
                    </Response>
                    
                    {/* Sources */}
                    {message.contextDocs && message.contextDocs.length > 0 && (
                      <Sources sources={message.contextDocs} className="mt-4" />
                    )}
                    
                    {/* Actions */}
                    {!message.isError && (
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Actions
                          onCopy={() => handleCopy(message.content)}
                          onLike={() => handleFeedback(message.id, true)}
                          onDislike={() => handleFeedback(message.id, false)}
                        />
                      </div>
                    )}
                  </>
                )}
              </MessageContent>
            </Message>
          ))}
        </ConversationContent>
        
        {/* Suggestions (show when chat has only welcome message) */}
        {messages.length === 1 && !isLoading && (
          <div className="px-6 pb-6">
            <div className="max-w-4xl mx-auto">
              <Suggestions 
                suggestions={suggestions}
                onSelect={(suggestion) => setInput(suggestion)}
              />
            </div>
          </div>
        )}
        
        {/* Input */}
        <PromptInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          placeholder="Ask about OPERA operations, reservations, database queries..."
          disabled={isLoading}
          isLoading={isLoading}
        />
      </Conversation>
      </div>
    </div>
  )
}

export default ChatPage
