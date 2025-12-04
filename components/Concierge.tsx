import React, { useState, useEffect, useRef } from 'react';
import { generateWineGuide } from '../services/geminiService';
import { ChatMessage, LatLng } from '../types';

export const Concierge: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Olá! Sou seu especialista em vinhos local. Para onde você está planejando viajar, ou que tipo de experiência com vinhos você procura hoje?",
    }
  ]);
  const [input, setInput] = useState('');
  const [location, setLocation] = useState<LatLng | undefined>(undefined);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => console.log("Geolocation denied or error", error)
      );
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    const loadingId = 'loading-' + Date.now();
    setMessages(prev => [...prev, { id: loadingId, role: 'model', text: '', isLoading: true }]);

    const response = await generateWineGuide(userMsg.text, location);

    setMessages(prev => prev.map(msg => {
      if (msg.id === loadingId) {
        return {
          id: loadingId,
          role: 'model',
          text: response.text,
          places: response.places,
          isLoading: false
        };
      }
      return msg;
    }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col">
      <div className="text-center mb-8">
        <h2 className="text-3xl serif font-bold text-stone-900">Concierge Wine Locals</h2>
        <p className="text-stone-500 mt-2">Desenvolvido com Google Gemini & Maps</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-6 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-6 py-4 ${
                msg.role === 'user'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-800 shadow-sm'
              }`}
            >
              {msg.isLoading ? (
                <div className="flex space-x-2 items-center h-6">
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              ) : (
                <>
                  <div className="prose prose-stone prose-p:my-2 prose-headings:font-serif prose-headings:text-stone-900 max-w-none text-sm sm:text-base whitespace-pre-wrap">
                    {msg.text}
                  </div>
                  
                  {/* Grounding Chips */}
                  {msg.places && msg.places.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-stone-200">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Lugares Recomendados</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {msg.places.map((place, idx) => (
                          <a
                            key={idx}
                            href={place.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center p-3 rounded-lg border border-stone-200 hover:border-red-800 hover:bg-stone-50 transition-colors group"
                          >
                            <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-800 rounded-full flex items-center justify-center font-bold text-sm group-hover:bg-red-800 group-hover:text-white transition-colors">
                              {idx + 1}
                            </div>
                            <div className="ml-3 overflow-hidden">
                              <p className="text-sm font-semibold text-stone-900 truncate">{place.title}</p>
                              <p className="text-xs text-stone-500 truncate">{place.address || 'Ver no Mapa'}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="relative">
        <div className="flex items-center bg-white rounded-full border border-stone-300 shadow-sm px-4 py-2 focus-within:ring-2 focus-within:ring-red-800 focus-within:border-transparent">
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Peça um roteiro, ex: 'Fim de semana romântico no Vale dos Vinhedos'"
            className="flex-1 bg-transparent border-none focus:ring-0 text-stone-900 placeholder-stone-400 py-2 outline-none"
            />
            <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="ml-2 p-2 text-red-800 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
            >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            </button>
        </div>
      </div>
    </div>
  );
};