import React from 'react';
import { Bot, User } from 'lucide-react';

/**
 * Message Container - shadcn AI style
 * Purpose-built for AI chat applications
 */
export const Message = ({ from, children, className = '' }) => {
  const isBot = from === 'assistant' || from === 'bot';
  
  return (
    <div className={`group relative flex gap-4 ${isBot ? 'bg-card/30 dark:bg-neutral-900/30' : ''} px-6 py-6 ${className}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 flex items-start`}>
        <div className={`
          flex h-8 w-8 items-center justify-center rounded-md
          ${isBot 
            ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white' 
            : 'bg-muted dark:bg-neutral-800 text-foreground dark:text-neutral-300'
          }
        `}>
          {isBot ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 space-y-4 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export const MessageContent = ({ children, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {children}
    </div>
  );
};

