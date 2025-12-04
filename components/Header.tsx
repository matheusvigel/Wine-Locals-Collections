import React from 'react';
import { User } from '../types';

interface HeaderProps {
  onNavigate: (page: 'home' | 'concierge') => void;
  activePage: 'home' | 'concierge';
  user: User | null;
  onLoginClick: () => void;
  onProfileClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onNavigate, 
  activePage,
  user,
  onLoginClick,
  onProfileClick
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <span className="serif text-2xl font-black text-stone-900 tracking-tighter group-hover:opacity-80 transition-opacity">
              Wine Locals<span className="text-red-800 text-3xl leading-none">.</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex space-x-1">
            <button
              onClick={() => onNavigate('home')}
              className={`px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-200 ${
                activePage === 'home' 
                  ? 'bg-stone-100 text-stone-900' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              Coleções
            </button>
            <button
              onClick={() => onNavigate('concierge')}
              className={`px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-200 flex items-center ${
                activePage === 'concierge' 
                  ? 'bg-stone-100 text-stone-900' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              <svg className="w-4 h-4 mr-2 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              Concierge IA
            </button>
          </nav>

          {/* User / Auth Area */}
          <div className="flex items-center">
             {user ? (
                 <button 
                    onClick={onProfileClick}
                    className="flex items-center space-x-2 hover:bg-stone-100 p-1.5 pr-4 rounded-full transition-all border border-transparent hover:border-stone-200 group"
                 >
                    <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full object-cover shadow-sm group-hover:shadow-md transition-shadow" />
                    <span className="text-sm font-bold text-stone-700 hidden sm:block group-hover:text-stone-900">{user.name.split(' ')[0]}</span>
                 </button>
             ) : (
                 <button 
                    onClick={onLoginClick}
                    className="text-xs font-bold uppercase tracking-widest px-5 py-2.5 bg-stone-900 text-white rounded-full hover:bg-red-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                 >
                    Entrar
                 </button>
             )}

             {/* Mobile Menu Button (Mock) */}
            <div className="md:hidden ml-2">
                <button className="text-stone-500 hover:text-stone-900 p-2">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};