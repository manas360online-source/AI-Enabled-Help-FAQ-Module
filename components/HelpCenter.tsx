
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, QuickTopic } from '../types';
import { QUICK_TOPICS } from '../constants';
import { askGeminiStream } from '../services/geminiService';

const HelpCenter: React.FC = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickTopics, setShowQuickTopics] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSubmit = async (e?: React.FormEvent, customQuery?: string) => {
    e?.preventDefault();
    const userQuery = customQuery || query;
    
    if (!userQuery.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: userQuery };
    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setShowQuickTopics(false);
    setIsLoading(true);

    try {
      let currentResponse = '';
      const assistantMessage: Message = { role: 'assistant', content: '' };
      setMessages(prev => [...prev, assistantMessage]);

      await askGeminiStream(userQuery, (chunk) => {
        currentResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { 
            role: 'assistant', 
            content: currentResponse 
          };
          return newMessages;
        });
      });
    } catch (error) {
      console.error('Help Center Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm sorry, I couldn't process your question right now. Please try again or contact support@manas360.com for assistance.",
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickTopic = (topicQuery: string) => {
    handleSubmit(undefined, topicQuery);
  };

  const handleNewConversation = () => {
    setMessages([]);
    setShowQuickTopics(true);
    inputRef.current?.focus();
  };

  const handleFeedback = (idx: number, helpful: boolean) => {
    setMessages(prev => {
      const newMessages = [...prev];
      newMessages[idx] = { ...newMessages[idx], feedback: helpful };
      return newMessages;
    });
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('🆘')) {
        return <div key={i} className="my-2 p-3 bg-red-50 border border-red-200 rounded-lg font-bold text-red-700">{line}</div>;
      }
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return <div key={i} className="ml-4 flex gap-2"><span className="text-slate-400">•</span> <span>{line.substring(2)}</span></div>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold my-1 text-slate-800">{line.replace(/\*\*/g, '')}</p>;
      }
      return <p key={i} className="mb-1">{line}</p>;
    });
  };

  return (
    <div id="help" className="flex flex-col bg-white rounded-3xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100 max-w-4xl mx-auto min-h-[700px] h-[700px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-white text-2xl">
            🤖
          </div>
          <div>
            <h2 className="text-xl font-bold text-white leading-tight">AI Help Center</h2>
            <p className="text-indigo-100 text-xs">Always here to support your mental wellness journey</p>
          </div>
        </div>
        {messages.length > 0 && (
          <button 
            onClick={handleNewConversation}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs font-semibold transition-all border border-white/20"
          >
            New Question
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 chat-scrollbar space-y-6">
        {messages.length === 0 && showQuickTopics && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">👋 Hi! How can we help?</h3>
              <p className="text-slate-500 max-w-md mx-auto">Ask about booking, pricing, privacy, or get immediate support in a crisis.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUICK_TOPICS.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickTopic(topic.query)}
                  className="group flex items-center gap-4 p-4 text-left bg-slate-50 border-2 border-slate-100 rounded-2xl hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">{topic.icon}</span>
                  <div>
                    <span className="block text-sm font-semibold text-slate-800 group-hover:text-indigo-700">{topic.label}</span>
                    <span className="text-xs text-slate-500 line-clamp-1">Commonly asked questions</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, idx) => (
          <div
            key={idx}
            className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in duration-300`}
          >
            <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center text-xl shadow-sm ${
              message.role === 'user' 
                ? 'bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white' 
                : 'bg-emerald-100 text-emerald-600'
            }`}>
              {message.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`max-w-[80%] flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                message.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : message.isError 
                    ? 'bg-red-50 text-red-700 border border-red-100 rounded-tl-none'
                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
              }`}>
                {renderContent(message.content)}
              </div>
              
              {message.role === 'assistant' && !message.isError && (
                <div className="mt-2 flex items-center gap-3">
                  {message.feedback === undefined ? (
                    <>
                      <span className="text-[10px] text-slate-400 font-medium">Was this helpful?</span>
                      <button onClick={() => handleFeedback(idx, true)} className="text-xs p-1 hover:bg-slate-100 rounded transition-colors grayscale hover:grayscale-0">👍</button>
                      <button onClick={() => handleFeedback(idx, false)} className="text-xs p-1 hover:bg-slate-100 rounded transition-colors grayscale hover:grayscale-0">👎</button>
                    </>
                  ) : (
                    <span className="text-[10px] text-emerald-500 font-medium">
                      {message.feedback ? 'Glad it helped! 😊' : 'We will improve! Thanks.'}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex gap-4 items-start">
             <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-xl shadow-sm">🤖</div>
             <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
             </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-slate-50/50 border-t border-slate-100">
        <form onSubmit={(e) => handleSubmit(e)} className="relative group">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe your query (e.g., 'How to book?')..."
            disabled={isLoading}
            className="w-full bg-white border-2 border-slate-100 rounded-3xl pl-6 pr-14 py-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all disabled:opacity-50 shadow-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-2xl flex items-center justify-center transition-all shadow-md shadow-indigo-100 active:scale-95"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : '➤'}
          </button>
        </form>
        <div className="mt-3 flex items-center justify-between px-2">
          <p className="text-[10px] text-slate-400">Press Enter to send. Always check with a professional for clinical advice.</p>
          <a href="#" className="text-[10px] font-bold text-indigo-600 hover:underline">Human Support</a>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
