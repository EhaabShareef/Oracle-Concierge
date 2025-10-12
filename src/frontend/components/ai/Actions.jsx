import React from 'react';
import { ThumbsUp, ThumbsDown, Copy, RefreshCw, Check } from 'lucide-react';

/**
 * Actions Component - interactive action buttons for messages
 */
export const Actions = ({ 
  onCopy,
  onLike,
  onDislike,
  onRegenerate,
  className = ''
}) => {
  const [copied, setCopied] = React.useState(false);
  
  const handleCopy = () => {
    if (onCopy) {
      onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* Copy Button */}
      {onCopy && (
        <button
          onClick={handleCopy}
          className="p-2 rounded-md hover:bg-neutral-800 text-neutral-500 hover:text-neutral-300 transition-colors"
          title="Copy to clipboard"
        >
          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
        </button>
      )}
      
      {/* Like Button */}
      {onLike && (
        <button
          onClick={onLike}
          className="p-2 rounded-md hover:bg-neutral-800 text-neutral-500 hover:text-green-400 transition-colors"
          title="Helpful response"
        >
          <ThumbsUp className="h-4 w-4" />
        </button>
      )}
      
      {/* Dislike Button */}
      {onDislike && (
        <button
          onClick={onDislike}
          className="p-2 rounded-md hover:bg-neutral-800 text-neutral-500 hover:text-red-400 transition-colors"
          title="Not helpful"
        >
          <ThumbsDown className="h-4 w-4" />
        </button>
      )}
      
      {/* Regenerate Button */}
      {onRegenerate && (
        <button
          onClick={onRegenerate}
          className="p-2 rounded-md hover:bg-neutral-800 text-neutral-500 hover:text-blue-400 transition-colors"
          title="Regenerate response"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

