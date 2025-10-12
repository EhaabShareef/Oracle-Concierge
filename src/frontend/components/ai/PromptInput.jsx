import React, { useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';

/**
 * Prompt Input - auto-resizing textarea with send button
 */
export const PromptInput = ({ 
  value, 
  onChange, 
  onSubmit, 
  placeholder = "Ask me anything...",
  disabled = false,
  isLoading = false,
  className = ''
}) => {
  const textareaRef = useRef(null);
  
  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [value]);
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSubmit();
      }
    }
  };
  
  return (
    <div className={`border-t border-border bg-card/50 dark:bg-neutral-900/50 backdrop-blur-sm ${className}`}>
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="relative flex items-end gap-3">
          {/* Input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={disabled}
              rows={1}
              className={`
                w-full resize-none rounded-lg
                bg-background dark:bg-neutral-800/50 
                border border-border dark:border-neutral-700
                px-4 py-3 pr-12
                text-foreground dark:text-neutral-200 
                placeholder:text-muted-foreground dark:placeholder:text-neutral-500
                focus:outline-none focus:ring-2 focus:ring-ring dark:focus:ring-blue-500/50
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-200
                min-h-[48px] max-h-[200px]
              `}
            />
            
            {/* Character hint */}
            {value.length > 0 && (
              <div className="absolute bottom-2 left-3 text-xs text-muted-foreground dark:text-neutral-600">
                {value.length} chars
              </div>
            )}
          </div>
          
          {/* Send Button */}
          <button
            onClick={onSubmit}
            disabled={!value.trim() || disabled || isLoading}
            className={`
              flex-shrink-0
              h-12 w-12
              rounded-lg
              flex items-center justify-center
              transition-all duration-200
              ${value.trim() && !disabled && !isLoading
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/20 dark:shadow-blue-500/40'
                : 'bg-muted dark:bg-neutral-800 text-muted-foreground dark:text-neutral-600 cursor-not-allowed'
              }
            `}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </div>
        
        {/* Hints */}
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground dark:text-neutral-600">
          <span>Press Enter to send, Shift+Enter for new line</span>
          {isLoading && <span className="text-blue-500 dark:text-blue-400">AI is thinking...</span>}
        </div>
      </div>
    </div>
  );
};

