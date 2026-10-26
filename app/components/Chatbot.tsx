// components/Chatbot.tsx
'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RobotIcon, CloseIcon } from './Icons';
import { useLanguage } from '@/context/LanguageContext';

export default function Chatbot() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  const initialGreetings: Record<string, string> = {
    en: "Hi! I'm Mehdi's AI assistant. Ask me anything about his projects, skills, or experience!",
    fr: "Bonjour ! Je suis l'assistant IA de Mehdi. Posez-moi des questions sur ses projets, compétences ou expérience !",
    es: "¡Hola! Soy el asistente de IA de Mehdi. ¡Pregúntame lo que quieras sobre sus proyectos, habilidades o experiencia!"
  };

  const quickQuestions: Record<string, string[]> = {
    en: [
      "🚀 Tell me about Mehdi's projects",
      "💻 What is his tech stack?",
      "📫 How can I contact him?",
      "📄 Can I see his experience?"
    ],
    fr: [
      "🚀 Parle-moi des projets de Mehdi",
      "💻 Quelle est sa stack technique ?",
      "📫 Comment le contacter ?",
      "📄 Quelle est son expérience ?"
    ],
    es: [
      "🚀 Cuéntame sobre los proyectos de Mehdi",
      "💻 ¿Cuál es su stack tecnológico?",
      "📫 ¿Cómo puedo contactarlo?",
      "📄 ¿Cuál es su experiencia?"
    ]
  };

  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; time?: string }[]>([
    { 
      role: 'bot', 
      text: initialGreetings[language] || initialGreetings.en,
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);

  // Auto-scroll l-t7t mli kaytzad message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Click Outside logic
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: userMsg, time: now }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      
      setMessages(prev => [
        ...prev, 
        { 
          role: 'bot', 
          text: data.reply || "Sorry, I couldn't process that. Please try again.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev, 
        { 
          role: 'bot', 
          text: "Connection error. Please make sure your network is active and try again.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      { 
        role: 'bot', 
        text: initialGreetings[language] || initialGreetings.en,
        time: 'Just now'
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="fixed bottom-6 left-6 z-40 flex items-center gap-3 group"
          >
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open AI Assistant"
              className="relative w-14 h-14 bg-[#111111] hover:bg-black text-white rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.25)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 border border-white/10"
            >
              <RobotIcon className="w-6 h-6 transition-transform group-hover:rotate-6" />
              
              {/* Online indicator ping */}
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#111111]"></span>
              </span>
            </button>

            {/* Desktop Tooltip Badge */}
            <div 
              onClick={() => setIsOpen(true)}
              className="hidden md:flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-gray-200/80 shadow-md text-xs font-medium text-gray-800 cursor-pointer hover:border-gray-300 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Ask Mehdi AI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatbotRef}
            initial={{ opacity: 0, y: 25, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-[calc(100%-2rem)] sm:w-[380px] h-[520px] max-h-[85vh] bg-white border border-gray-200/90 rounded-[1.75rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.22)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#111111] px-4 py-3.5 flex justify-between items-center text-white shrink-0 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-gradient-to-tr from-gray-800 to-gray-600 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
                    <RobotIcon className="w-5 h-5 text-gray-200" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#111111] rounded-full"></div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-semibold text-sm tracking-tight text-white">Mehdi AI</h4>
                    <span className="text-[10px] font-mono uppercase bg-white/10 text-gray-300 px-1.5 py-0.2 rounded">Assistant</span>
                  </div>
                  <p className="text-[11px] text-emerald-400/90 flex items-center gap-1 font-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online • Ready to help
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Reset Conversation Button */}
                <button 
                  onClick={handleReset} 
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5"></path>
                  </svg>
                </button>

                {/* Close Button */}
                <button 
                  onClick={() => setIsOpen(false)} 
                  title="Close chat"
                  aria-label="Close chat"
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all hover:rotate-90"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-[#FBFBFC] flex flex-col gap-3.5 custom-scrollbar">
              {messages.map((msg, i) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.98 }} 
                    animate={{ opacity: 1, y: 0, scale: 1 }} 
                    transition={{ duration: 0.2 }}
                    key={i} 
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-end gap-2 max-w-[85%]">
                      {!isUser && (
                        <div className="w-6 h-6 rounded-full bg-gray-200/80 flex items-center justify-center shrink-0 mb-1 border border-gray-300/40">
                          <RobotIcon className="w-3.5 h-3.5 text-gray-600" />
                        </div>
                      )}
                      <div 
                        className={`p-3.5 text-xs sm:text-sm leading-relaxed ${
                          isUser 
                            ? 'bg-[#111111] text-white rounded-2xl rounded-br-xs shadow-xs' 
                            : 'bg-white border border-gray-200/80 text-gray-800 rounded-2xl rounded-bl-xs shadow-2xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                    {msg.time && (
                      <span className={`text-[10px] text-gray-400 mt-1 px-1 font-mono ${isUser ? 'text-right' : 'text-left pl-8'}`}>
                        {msg.time}
                      </span>
                    )}
                  </motion.div>
                );
              })}

              {/* Starter Quick Prompt Chips */}
              {messages.length === 1 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="pt-2 pl-8 flex flex-col gap-2"
                >
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                    Suggested Questions
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {(quickQuestions[language] || quickQuestions.en).map((question, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(question)}
                        className="text-left text-xs bg-white hover:bg-gray-100/90 text-gray-700 hover:text-black py-2 px-3 rounded-xl border border-gray-200/80 hover:border-gray-300 transition-all shadow-2xs hover:shadow-xs active:scale-98 flex items-center justify-between group"
                      >
                        <span>{question}</span>
                        <span className="text-gray-300 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all text-xs">→</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2 max-w-[85%]">
                  <div className="w-6 h-6 rounded-full bg-gray-200/80 flex items-center justify-center shrink-0 mb-1 border border-gray-300/40">
                    <RobotIcon className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                  <div className="bg-white border border-gray-200/80 text-gray-400 p-3 rounded-2xl rounded-bl-xs text-xs flex gap-1.5 items-center shadow-2xs h-9">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form Area */}
            <div className="p-3 bg-white border-t border-gray-100 shrink-0">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={language === 'fr' ? "Posez une question..." : language === 'es' ? "Escribe un mensaje..." : "Ask a question..."}
                  className="w-full bg-gray-100/80 hover:bg-gray-100 focus:bg-white text-[#111111] placeholder-gray-400 rounded-2xl pl-4 pr-12 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black/20 border border-transparent transition-all"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()} 
                  aria-label="Send message"
                  className="absolute right-1.5 w-8 h-8 bg-[#111111] hover:bg-black text-white rounded-xl flex items-center justify-center disabled:opacity-30 disabled:hover:bg-[#111111] transition-all active:scale-95 shadow-xs"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-0.5">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
              <p className="text-[10px] text-gray-400 text-center pt-2 font-light">
                Powered by Gemini • Portfolio AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}