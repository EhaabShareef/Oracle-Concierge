import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Search, Code, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

/**
 * Tool Component - displays AI tool/function calls
 */
export const Tool = ({ 
  name, 
  status = 'pending', 
  result = null,
  args = {},
  children,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const getIcon = () => {
    switch (name) {
      case 'schemaSearch': return <Search className="h-4 w-4" />;
      case 'executeSQL': return <Database className="h-4 w-4" />;
      case 'planSQL': return <Code className="h-4 w-4" />;
      default: return <Database className="h-4 w-4" />;
    }
  };
  
  const getStatusIcon = () => {
    switch (status) {
      case 'complete': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'pending': return <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />;
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Loader2 className="h-4 w-4 text-neutral-500" />;
    }
  };
  
  const getStatusColor = () => {
    switch (status) {
      case 'complete': return 'border-green-500/30 bg-green-500/5';
      case 'pending': return 'border-blue-500/30 bg-blue-500/5';
      case 'error': return 'border-red-500/30 bg-red-500/5';
      default: return 'border-neutral-700 bg-neutral-800/30';
    }
  };
  
  return (
    <div className={`rounded-lg border ${getStatusColor()} overflow-hidden ${className}`}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-800/30 transition-colors"
      >
        {isExpanded ? <ChevronDown className="h-4 w-4 text-neutral-400" /> : <ChevronRight className="h-4 w-4 text-neutral-400" />}
        
        <div className="flex items-center gap-2">
          {getIcon()}
          <span className="text-sm font-medium text-neutral-200">{name}</span>
        </div>
        
        <div className="ml-auto flex items-center gap-2">
          {getStatusIcon()}
          <span className="text-xs text-neutral-500 capitalize">{status}</span>
        </div>
      </button>
      
      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-neutral-700/50 px-4 py-3 space-y-3">
          {/* Arguments */}
          {Object.keys(args).length > 0 && (
            <div>
              <div className="text-xs font-medium text-neutral-400 mb-2">Arguments</div>
              <div className="bg-neutral-900/50 rounded p-3 font-mono text-xs text-neutral-400">
                {JSON.stringify(args, null, 2)}
              </div>
            </div>
          )}
          
          {/* Result */}
          {children || result ? (
            <div>
              <div className="text-xs font-medium text-neutral-400 mb-2">Result</div>
              <div className="bg-neutral-900/50 rounded p-3 text-sm text-neutral-300">
                {children || (typeof result === 'string' ? result : JSON.stringify(result, null, 2))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

