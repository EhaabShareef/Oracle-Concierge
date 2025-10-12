import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Suggestions Component - quick prompt suggestions
 */
export const Suggestions = ({ suggestions = [], onSelect, className = '' }) => {
  if (!suggestions || suggestions.length === 0) return null;
  
  return (
    <div className={`${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-blue-400" />
        <span className="text-sm font-medium text-neutral-400">Suggestions</span>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(suggestion)}
            className="
              px-4 py-2 rounded-full
              bg-neutral-800/50 border border-neutral-700
              text-sm text-neutral-300
              hover:bg-neutral-800 hover:border-blue-500/50 hover:text-blue-400
              transition-all duration-200
              whitespace-nowrap
            "
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

