import React, { useState, useEffect } from 'react';
import { Brain, Plus } from 'lucide-react';
import { Message, MessageContent } from '../components/ai/Message';
import { Response } from '../components/ai/Response';
import { Conversation, ConversationContent } from '../components/ai/Conversation';
import { PromptInput } from '../components/ai/PromptInput';
import { Sources } from '../components/ai/Sources';
import { Actions } from '../components/ai/Actions';
import { Tool } from '../components/ai/Tool';
import { Suggestions } from '../components/ai/Suggestions';
import { TypingIndicator } from '../components/ai/Loader';
;

const ChatPage = ({ onLearningUpdate }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState(null);

  // Welcome message on mount
  useEffect(() => {
    const welcomeMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: 'Hello! I\'m **OracleConcierge**, your AI-powered assistant for the OPERA database. \n\nWhat would you like to know?',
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
    'Show me all reservation tables',
    'How to create a new reservation?',
    'What are the guest profile fields?',
    'Explain the check-in process',
    'List all OPERA workflows'
  ];


  const handleNewChat = () => {
    setCurrentSessionId(null);
    const welcomeMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: 'Hello! I\'m **OracleConcierge**, your AI-powered assistant for the OPERA database.\n\nWhat would you like to know?',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  };

  return (
    <div className="h-full flex bg-background">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="flex-shrink-0 border-b border-border bg-card dark:bg-neutral-900">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">OracleConcierge</h2>
                  <p className="text-xs text-muted-foreground">AI-Powered OPERA Assistant</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleNewChat}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span className="text-sm">New Chat</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conversation */}
        <div className="flex-1 flex flex-col min-h-0">
          <Conversation className="flex-1 flex flex-col">
            <ConversationContent className="flex-1 overflow-y-auto">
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
                <div className="w-full mx-auto">
                  <Suggestions 
                    suggestions={suggestions}
                    onSelect={(suggestion) => setInput(suggestion)}
                  />
                </div>
              </div>
            )}
          </Conversation>
          
          {/* Input */}
          <PromptInput
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            placeholder="Ask about OPERA operations, reservations, database queries..."
            disabled={isLoading}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default ChatPage