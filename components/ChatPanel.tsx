
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { AIMessage, UserMessage } from './Message';
import { SendIcon, SpinnerIcon } from './Icons';

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  onRateMessage: (messageId: string, rating: number) => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ messages, isLoading, onSendMessage, onRateMessage }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputText]);

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-lg border border-stone-200 dark:border-slate-700 shadow-sm overflow-hidden min-h-0">
      <div className="flex-1 p-4 overflow-y-auto space-y-6">
          {messages.map((msg) =>
            msg.sender === 'ai' ? (
              <AIMessage key={msg.id} message={msg} onRate={onRateMessage} />
            ) : (
              <UserMessage key={msg.id} message={msg} />
            )
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <SpinnerIcon />
                  <span className="text-sm font-medium animate-pulse">AI is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
      </div>
      <div className="p-2 sm:p-4 border-t border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800">
        <form onSubmit={handleSubmit} className="flex items-start space-x-2 sm:space-x-4">
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                }
            }}
            placeholder="Ask a question or explore a doctrine..."
            className="flex-1 p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none overflow-y-auto max-h-40"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="p-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </div>
  );
};
