import React, { useEffect, useRef } from 'react';

/**
 * Conversation Container - auto-scrolling chat container
 */
export const Conversation = ({ children, className = '' }) => {
  return (
    <div className={`flex flex-col h-full ${className}`}>
      {children}
    </div>
  );
};

export const ConversationContent = ({ children, className = '' }) => {
  const scrollRef = useRef(null);
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [children]);
  
  return (
    <div 
      ref={scrollRef}
      className={`flex-1 overflow-y-auto scroll-smooth ${className}`}
    >
      <div className="space-y-0">
        {children}
      </div>
    </div>
  );
};

