import React from 'react';

/**
 * Response Component - streaming-optimized text renderer
 * Handles markdown-style formatting for AI responses
 */
export const Response = ({ children, isStreaming = false }) => {
  if (!children) return null;
  
  // Format the response text with basic markdown support
  const formatText = (text) => {
    if (typeof text !== 'string') return text;
    
    // Split by newlines to preserve structure
    const lines = text.split('\n');
    
    return lines.map((line, i) => {
      // Headers
      if (line.startsWith('###')) {
        return <h3 key={i} className="text-lg font-semibold mt-4 mb-2 text-foreground">{line.replace(/^###\s*/, '')}</h3>;
      }
      if (line.startsWith('##')) {
        return <h2 key={i} className="text-xl font-semibold mt-4 mb-2 text-foreground">{line.replace(/^##\s*/, '')}</h2>;
      }
      if (line.startsWith('#')) {
        return <h1 key={i} className="text-2xl font-bold mt-4 mb-2 text-foreground">{line.replace(/^#\s*/, '')}</h1>;
      }
      
      // Lists
      if (line.match(/^[\-\*]\s/)) {
        return (
          <li key={i} className="ml-4 text-foreground/80 dark:text-neutral-300 leading-relaxed">
            {line.replace(/^[\-\*]\s/, '')}
          </li>
        );
      }
      
      // Numbered lists
      if (line.match(/^\d+\.\s/)) {
        return (
          <li key={i} className="ml-4 text-foreground/80 dark:text-neutral-300 leading-relaxed list-decimal">
            {line.replace(/^\d+\.\s/, '')}
          </li>
        );
      }
      
      // Code blocks (inline)
      if (line.includes('`')) {
        const parts = line.split('`');
        return (
          <p key={i} className="text-foreground/80 dark:text-neutral-300 leading-relaxed my-2">
            {parts.map((part, j) => 
              j % 2 === 1 
                ? <code key={j} className="bg-muted dark:bg-neutral-800 px-1.5 py-0.5 rounded text-sm text-blue-500 dark:text-blue-400 font-mono">{part}</code>
                : part
            )}
          </p>
        );
      }
      
      // Bold text
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={i} className="text-foreground/80 dark:text-neutral-300 leading-relaxed my-2">
            {parts.map((part, j) => 
              j % 2 === 1 
                ? <strong key={j} className="font-semibold text-foreground">{part}</strong>
                : part
            )}
          </p>
        );
      }
      
      // Empty lines
      if (line.trim() === '') {
        return <div key={i} className="h-2" />;
      }
      
      // Regular paragraphs
      return <p key={i} className="text-foreground/80 dark:text-neutral-300 leading-relaxed my-2">{line}</p>;
    });
  };
  
  return (
    <div className={`prose prose-invert max-w-none ${isStreaming ? 'animate-pulse' : ''}`}>
      {formatText(children)}
      {isStreaming && (
        <span className="inline-block w-1 h-4 ml-1 bg-blue-500 animate-pulse" />
      )}
    </div>
  );
};

