import React, { useRef, useState, useEffect } from 'react';
import { Collection, PlaceItem, User } from '../types';
import { PlaceCard } from './PlaceCard';

interface CarouselSectionProps {
  collection: Collection;
  onCollectionClick: (id: string) => void;
  onPlaceClick: (place: PlaceItem) => void;
  user: User | null;
  onTogglePlaceSave: (placeId: string) => void;
}

export const CarouselSection: React.FC<CarouselSectionProps> = ({ 
  collection, 
  onCollectionClick, 
  onPlaceClick,
  user,
  onTogglePlaceSave
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeft(scrollLeft > 5);
      setShowRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [collection]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollAmount = direction === 'left' 
        ? -(container.clientWidth * 0.75) 
        : (container.clientWidth * 0.75);
      
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-8 mb-8 group/section">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-end justify-between border-b border-stone-200 pb-4">
          <div 
            className="cursor-pointer group"
            onClick={() => onCollectionClick(collection.id)}
          >
            <h2 className="text-2xl md:text-3xl font-black text-stone-900 serif uppercase tracking-tight group-hover:text-red-800 transition-colors">
              {collection.title}
            </h2>
            <p className="text-sm font-serif italic text-stone-500 mt-1 max-w-2xl">
              {collection.subtitle}
            </p>
          </div>
          
          <button 
            onClick={() => onCollectionClick(collection.id)}
            className="hidden sm:flex items-center text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-red-800 transition-colors"
          >
            Ver Todos
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Gradient */}
        <div 
            className={`absolute left-0 top-0 bottom-0 z-20 w-16 md:w-24 bg-gradient-to-r from-white via-white/80 to-transparent flex items-center justify-start pl-2 sm:pl-4 transition-opacity duration-300 ${showLeft ? 'opacity-0 group-hover/section:opacity-100 cursor-pointer' : 'opacity-0 pointer-events-none'}`}
            onClick={() => showLeft && scroll('left')}
        >
             <button 
                className="bg-white rounded-full p-2 shadow-lg border border-stone-100 text-stone-900 hover:text-red-800 hover:scale-110 transition-transform transform"
                tabIndex={showLeft ? 0 : -1}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
        </div>

        {/* Right Gradient */}
        <div 
            className={`absolute right-0 top-0 bottom-0 z-20 w-16 md:w-24 bg-gradient-to-l from-white via-white/80 to-transparent flex items-center justify-end pr-2 sm:pr-4 transition-opacity duration-300 ${showRight ? 'opacity-0 group-hover/section:opacity-100 cursor-pointer' : 'opacity-0 pointer-events-none'}`}
            onClick={() => showRight && scroll('right')}
        >
             <button 
                className="bg-white rounded-full p-2 shadow-lg border border-stone-100 text-stone-900 hover:text-red-800 hover:scale-110 transition-transform transform"
                tabIndex={showRight ? 0 : -1}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
        </div>

        <div 
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8 pb-8 pt-2 snap-x snap-mandatory scroll-smooth scroll-pl-4 sm:scroll-pl-6 lg:scroll-pl-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {collection.items.map((place) => {
             const isSaved = user?.savedPlaceIds.includes(place.id) || false;
             const isVisited = user?.visitedPlaceIds.includes(place.id) || false;

             return (
                <div key={place.id} className="snap-start">
                    <PlaceCard 
                        place={place} 
                        onClick={() => onPlaceClick(place)}
                        variant="compact"
                        isSaved={isSaved}
                        isVisited={isVisited}
                        onToggleSave={() => onTogglePlaceSave(place.id)}
                    />
                </div>
             );
          })}
          
          {/* View All Card */}
          <div 
             onClick={() => onCollectionClick(collection.id)}
             className="snap-start flex-shrink-0 w-[200px] flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-200 hover:border-red-800 hover:bg-red-50 cursor-pointer transition-all aspect-[4/5] ml-2 mr-4 sm:mr-6 lg:mr-8"
          >
             <span className="text-stone-900 font-bold serif text-lg mb-2">Explorar Tudo</span>
             <div className="h-12 w-12 rounded-full bg-white border border-stone-200 flex items-center justify-center text-red-800 shadow-sm">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};