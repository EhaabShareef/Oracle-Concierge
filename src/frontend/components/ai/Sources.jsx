import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, ExternalLink } from 'lucide-react';

/**
 * Sources Component - displays citations and references
 */
export const Sources = ({ sources = [], className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (!sources || sources.length === 0) return null;
  
  return (
    <div className={`rounded-lg border border-neutral-700 bg-neutral-800/30 overflow-hidden ${className}`}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-800/50 transition-colors"
      >
        {isExpanded ? <ChevronDown className="h-4 w-4 text-neutral-400" /> : <ChevronRight className="h-4 w-4 text-neutral-400" />}
        
        <FileText className="h-4 w-4 text-blue-400" />
        <span className="text-sm font-medium text-neutral-200">
          {sources.length} Source{sources.length !== 1 ? 's' : ''}
        </span>
        
        <div className="ml-auto text-xs text-neutral-500">
          Click to {isExpanded ? 'hide' : 'view'}
        </div>
      </button>
      
      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-neutral-700/50 px-4 py-3">
          <div className="space-y-2">
            {sources.map((source, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-3 p-3 rounded-lg bg-neutral-900/50 hover:bg-neutral-900/70 transition-colors group"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-xs font-medium text-blue-400">
                  {idx + 1}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-neutral-200 truncate group-hover:text-blue-400 transition-colors">
                    {source.title || source.docId || 'Untitled'}
                  </div>
                  
                  {source.score && (
                    <div className="text-xs text-neutral-500 mt-1">
                      Relevance: {(source.score * 100).toFixed(1)}%
                    </div>
                  )}
                  
                  {source.source && (
                    <div className="text-xs text-neutral-600 mt-0.5">
                      Source: {source.source}
                    </div>
                  )}
                </div>
                
                {source.url && (
                  <a 
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 text-neutral-500 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

