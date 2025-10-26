import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Sidebar } from '../components/Sidebar';
import { BibleViewer } from '../components/BibleViewer';
import { ChatPanel } from '../components/ChatPanel';
import { Message, DoctrineTopic, BiblePassage } from '../types';
import { getBibleExposition } from '../services/geminiService';
import { DOCTRINE_TOPICS, BIBLE_PASSAGES } from '../constants';
import { MenuIcon, XIcon, PanelLeftOpen, PanelLeftClose } from '../components/Icons';

export default function ChatApp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'ai',
      text: 'Welcome! How can I assist you in your study of the Scriptures today? You can ask a question or select a doctrine from the menu to begin.',
      rating: 0,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<DoctrineTopic | null>(null);
  const [currentPassage, setCurrentPassage] = useState<BiblePassage>(BIBLE_PASSAGES['John 1:1-5']);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    
    if (selectedTopic) {
      setCurrentPassage(BIBLE_PASSAGES[selectedTopic.keyVerse]);
      const topicMessage = `Explore the doctrine of: ${selectedTopic.name}. The key verse is ${selectedTopic.keyVerse}. What would you like to know about this?`;
      const newUserMessage: Message = {
        id: Date.now().toString(),
        sender: 'user',
        text: topicMessage,
      };
      
      setMessages((prev) => [...prev, newUserMessage]);
      handleSendMessage(topicMessage, true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTopic]);
  
  const handleSendMessage = useCallback(async (inputText: string, isTopicSelection = false) => {
    if (!inputText.trim()) return;

    if(!isTopicSelection){
        const newUserMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: inputText,
        };
        setMessages((prev) => [...prev, newUserMessage]);
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const aiResponseText = await getBibleExposition(inputText, currentPassage);
      const newAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        rating: 0,
      };
      setMessages((prev) => [...prev, newAiMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `Sorry, I encountered an error. Please try again. \nDetails: ${errorMessage}`,
        rating: 0,
        isError: true,
      };
      setMessages((prev) => [...prev, errorAiMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [currentPassage]);
  
  const handleSelectTopic = useCallback((topic: DoctrineTopic) => {
      setSelectedTopic(topic);
      if(window.innerWidth < 768) {
        setIsMobileMenuOpen(false);
      }
  }, []);

  const handleRating = useCallback((messageId: string, newRating: number) => {
    setMessages(prevMessages => 
      prevMessages.map(msg => 
        msg.id === messageId ? { ...msg, rating: newRating } : msg
      )
    );
  }, []);

  return (
    <div className="flex h-screen font-sans bg-stone-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/30 z-30 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 bg-white dark:bg-slate-800 shadow-lg transform transition-all duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} ${isSidebarCollapsed ? 'md:w-20' : 'md:w-72'}`}>
        <Sidebar topics={DOCTRINE_TOPICS} onSelectTopic={handleSelectTopic} selectedTopic={selectedTopic} isCollapsed={isSidebarCollapsed} />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="flex items-center justify-between p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-stone-200 dark:border-slate-700 relative z-10">
            <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-slate-500 dark:text-slate-400"
                aria-label={isMobileMenuOpen ? "Close sidebar" : "Open sidebar"}
            >
                {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden md:block text-slate-500 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-700 p-1 rounded-md"
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isSidebarCollapsed ? <PanelLeftOpen className="w-5 h-5"/> : <PanelLeftClose className="w-5 h-5"/>}
            </button>
            <h1 className="text-xl font-bold text-center text-slate-800 dark:text-slate-200 flex-1">
                AI Bible Exposition Tool
            </h1>
            <div className="w-8 md:w-14"></div> {/* Spacer to balance header */}
        </header>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <div className="flex-1 flex flex-col p-2 sm:p-4 gap-4 overflow-y-auto">
            <div className="lg:hidden flex-shrink-0">
                <BibleViewer passage={currentPassage} />
            </div>
            <ChatPanel 
              messages={messages} 
              isLoading={isLoading} 
              onSendMessage={handleSendMessage} 
              onRateMessage={handleRating}
            />
          </div>
          <aside className="hidden lg:flex flex-col w-2/5 xl:w-1/3 p-4 border-l border-stone-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 overflow-y-auto">
            <BibleViewer passage={currentPassage} />
          </aside>
        </div>
      </main>
    </div>
  );
}