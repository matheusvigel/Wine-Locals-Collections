import React from 'react';
import { PlaceItem } from '../types';

interface PlaceCardProps {
  place: PlaceItem;
  onClick: () => void;
  isSaved?: boolean;
  isVisited?: boolean;
  onToggleSave?: () => void;
  variant?: 'detailed' | 'compact';
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ 
  place, 
  onClick, 
  isSaved = false,
  isVisited = false,
  onToggleSave,
  variant = 'detailed' 
}) => {

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleSave) onToggleSave();
  };

  // --- COMPACT VARIANT (Home Page / Netflix Style) ---
  if (variant === 'compact') {
    return (
      <div 
        className="group flex-shrink-0 w-[240px] sm:w-[280px] cursor-pointer mr-6 relative flex flex-col"
        onClick={onClick}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-stone-100 shadow-sm group-hover:shadow-xl group-hover:shadow-stone-900/10 transition-all duration-500">
          <img 
            src={place.images[0]} 
            alt={place.title} 
            className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
          
          {/* Subtle Gradient Overlay for Depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

           {/* Actions Overlay */}
          <div className="absolute top-3 right-3 z-10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button 
              onClick={handleAction}
              className={`p-2 rounded-full shadow-lg backdrop-blur-md transition-colors ${
                isSaved ? 'bg-red-800 text-white' : 'bg-white/90 text-stone-600 hover:text-red-800'
              }`}
            >
               <svg className="w-4 h-4" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          
          {/* Badge */}
          {isVisited && (
            <div className="absolute bottom-3 left-3">
                <span className="px-2 py-1 bg-green-500/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wide rounded flex items-center shadow-sm">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Já vivi
                </span>
            </div>
          )}
        </div>

        {/* Text Content */}
        <div className="px-1">
           {/* Tags / Meta */}
           <div className="flex items-center space-x-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
               <span className="text-[10px] font-bold text-stone-900 uppercase tracking-widest border border-stone-200 px-1.5 py-0.5 rounded-sm">
                 {place.type}
               </span>
               {place.city && (
                 <span className="text-[10px] font-medium text-stone-500 uppercase tracking-wider">
                   • {place.city}
                 </span>
               )}
           </div>

           {/* Title */}
          <h3 className="text-xl font-bold text-stone-900 serif leading-none tracking-tight group-hover:text-red-800 transition-colors">
            {place.title}
          </h3>
        </div>
      </div>
    );
  }

  return null;
};