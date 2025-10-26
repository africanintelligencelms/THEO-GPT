
import React from 'react';
import { marked } from 'marked';
import { Message } from '../types';
import { UserIcon, SparklesIcon, StarIcon, AlertTriangleIcon } from './Icons';

interface MessageProps {
  message: Message;
}

interface AIMessageProps extends MessageProps {
  onRate: (messageId: string, rating: number) => void;
}

const StarRating: React.FC<{ message: Message; onRate: (messageId: string, rating: number) => void }> = ({ message, onRate }) => {
    const rating = message.rating || 0;
    return (
        <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => onRate(message.id, star)} aria-label={`Rate ${star} stars`}>
                    <StarIcon
                        className={`w-5 h-5 transition-colors ${
                            star <= rating
                                ? 'text-yellow-400'
                                : 'text-gray-400 hover:text-yellow-300'
                        }`}
                    />
                </button>
            ))}
        </div>
    );
};

const ParsedMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const html = marked.parse(text, { breaks: true, gfm: true }) as string;
    return (
        <div 
            className="prose prose-sm prose-slate dark:prose-invert max-w-none" 
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}

export const UserMessage: React.FC<MessageProps> = ({ message }) => (
  <div className="flex justify-end">
    <div className="flex items-start gap-3 max-w-xl">
      <div className="order-2 bg-blue-600 text-white p-3 rounded-2xl rounded-br-none shadow-md">
        <p className="text-sm font-normal">{message.text}</p>
      </div>
      <div className="order-1 flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center self-end">
        <UserIcon />
      </div>
    </div>
  </div>
);

export const AIMessage: React.FC<AIMessageProps> = ({ message, onRate }) => {
    const messageBaseClasses = "p-3 rounded-2xl rounded-bl-none shadow-md";
    const messageColorClasses = message.isError 
        ? "bg-red-100 dark:bg-red-900/50 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200"
        : "bg-stone-100 dark:bg-slate-700";
    
    return (
        <div className="flex justify-start">
            <div className="flex items-start gap-3 max-w-xl">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 dark:bg-slate-600 flex items-center justify-center text-white self-end">
                   {message.isError ? <AlertTriangleIcon /> : <SparklesIcon />}
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <div className={`${messageBaseClasses} ${messageColorClasses}`}>
                        {message.isError ? <p className="text-sm">{message.text}</p> : <ParsedMarkdown text={message.text} />}
                    </div>
                    {!message.isError && message.id !== 'init' && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 pl-2">
                             <div className="mt-1 p-2 border-t border-stone-200 dark:border-slate-600 w-full">
                                <p className="font-semibold mb-1">Feedback:</p>
                                <StarRating message={message} onRate={onRate} />
                                <p className="mt-2 text-red-600 dark:text-red-400 font-semibold">AI-assisted exposition; verify against Scripture.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
