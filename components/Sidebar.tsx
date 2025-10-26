import React from 'react';
import { DoctrineTopic } from '../types';
import { BookIcon, LogOutIcon, UserIcon } from './Icons';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  topics: DoctrineTopic[];
  selectedTopic: DoctrineTopic | null;
  onSelectTopic: (topic: DoctrineTopic) => void;
  isCollapsed: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ topics, selectedTopic, onSelectTopic, isCollapsed }) => {
  const { user, logout } = useAuth();

  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-800 border-r border-stone-200 dark:border-slate-700">
      <div className={`p-4 border-b border-stone-200 dark:border-slate-700 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
        <BookIcon />
        <span className={`text-lg font-semibold text-slate-800 dark:text-slate-200 ${isCollapsed ? 'hidden' : 'block'}`}>Doctrine Explorer</span>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <ul>
          {topics.map((topic) => (
            <li key={topic.id}>
              <button
                onClick={() => onSelectTopic(topic)}
                className={`w-full text-left p-3 my-1 rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''} ${
                  selectedTopic?.id === topic.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'hover:bg-stone-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {/* Simplified view for collapsed state can be an icon if available */}
                <div className="flex flex-col">
                    <p className="font-semibold">{topic.name}</p>
                    <p className={`text-sm ${isCollapsed ? 'hidden' : ''} ${selectedTopic?.id === topic.id ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{topic.description}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-stone-200 dark:border-slate-700">
        {user && (
          <div className="mb-4 p-3 rounded-lg bg-stone-100 dark:bg-slate-700/50">
            <div className={`flex items-center gap-2 ${isCollapsed ? 'justify-center' : ''}`}>
              <UserIcon />
              <span className={`text-sm font-medium text-slate-700 dark:text-slate-300 truncate ${isCollapsed ? 'hidden' : 'block'}`}>{user.email}</span>
            </div>
            <button 
              onClick={logout} 
              className={`w-full mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors ${isCollapsed ? 'justify-center' : 'justify-start'}`}
            >
              <LogOutIcon />
              <span className={isCollapsed ? 'hidden' : 'block'}>Logout</span>
            </button>
          </div>
        )}
        <div className={`text-xs text-center text-slate-500 dark:text-slate-400 ${isCollapsed ? 'hidden' : 'block'}`}>
          <p>&copy; {new Date().getFullYear()} AI Bible Exposition</p>
          <p>Powered by Google Gemini</p>
        </div>
      </div>
    </div>
  );
};