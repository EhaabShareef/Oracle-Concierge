import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Loader Component - loading states for AI operations
 */
export const Loader = ({ text = 'Thinking...', className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
      <span className="text-sm text-neutral-400">{text}</span>
    </div>
  );
};

/**
 * Typing Indicator - animated dots for streaming
 */
export const TypingIndicator = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="w-2 h-2 rounded-full bg-neutral-600 animate-bounce" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 rounded-full bg-neutral-600 animate-bounce" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 rounded-full bg-neutral-600 animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );
};

