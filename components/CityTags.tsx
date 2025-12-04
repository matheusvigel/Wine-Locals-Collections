import React from 'react';

export interface TagItem {
  id: string;
  label: string;
  image: string;
  code?: string;
  progress?: number;
}

interface CityTagProps {
  item: TagItem;
  onClick: () => void;
  index: number;
  isSelected?: boolean;
}

const TagShape: React.FC<CityTagProps> = ({ item, onClick, index, isSelected }) => {
  // Alternar leve rotação para dar um ar "natural/orgânico"
  const rotation = index % 2 === 0 ? 'rotate-1' : '-rotate-1';
  const selectedClass = isSelected ? 'scale-105 -translate-y-4 ring-4 ring-red-800/30 rounded-[20px]' : '';

  return (
    <div 
      onClick={onClick}
      className={`relative w-[160px] sm:w-[180px] h-[260px] sm:h-[280px] flex-shrink-0 cursor-pointer group transition-all duration-500 hover:-translate-y-4 hover:rotate-0 ${rotation} ${selectedClass} hover:z-10`}
    >
      {/* Sombra realista abaixo da tag */}
      <div className="absolute inset-x-4 bottom-0 h-4 bg-black/20 blur-xl rounded-[50%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* The SVG Shape representing the Luggage Tag */}
      <svg 
        viewBox="0 0 200 300" 
        className="absolute inset-0 w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)] group-hover:drop-shadow-[0_20px_25px_rgba(0,0,0,0.15)] transition-all duration-500"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="paper-texture" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.1 0" in="noise" result="coloredNoise" />
            <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="composite" />
            <feBlend mode="multiply" in="composite" in2="SourceGraphic" />
          </filter>
        </defs>

        {/* Tag Body */}
        <path 
          d="M 20,0 L 180,0 L 200,40 L 200,290 Q 200,300 190,300 L 10,300 Q 0,300 0,290 L 0,40 L 20,0 Z" 
          fill={isSelected ? "#fff1f2" : "#ffffff"}
          filter="url(#paper-texture)"
        />
        
        {/* Border stroke simulating card thickness */}
        <path 
          d="M 20,0 L 180,0 L 200,40 L 200,290 Q 200,300 190,300 L 10,300 Q 0,300 0,290 L 0,40 L 20,0 Z" 
          fill="none" 
          stroke={isSelected ? "#991b1b" : "#e7e5e4"}
          strokeWidth={isSelected ? "2" : "1"}
        />

        {/* The Hole with metallic rim effect */}
        <circle cx="100" cy="25" r="8" fill="#f5f5f4" stroke="#d6d3d1" strokeWidth="2" />
        <circle cx="100" cy="25" r="7" fill="transparent" stroke="#000000" strokeOpacity="0.1" strokeWidth="1" />
      </svg>

      {/* Content Container */}
      <div className="absolute inset-0 pt-[60px] pb-5 px-5 flex flex-col items-center text-center">
        
        {/* Title */}
        <div className="h-10 flex items-center justify-center mb-4 w-full">
            <h3 className={`font-black uppercase tracking-widest text-xs leading-tight line-clamp-2 transition-colors ${isSelected ? 'text-red-900' : 'text-stone-900 group-hover:text-red-800'}`}>
            {item.label}
            </h3>
        </div>

        {/* Image Container */}
        <div className="w-full flex-1 relative overflow-hidden rounded-[2px] shadow-inner bg-stone-200 group-hover:shadow-md transition-shadow">
          <div className="absolute inset-0 border-[3px] border-white z-10 opacity-50 pointer-events-none"></div>
          <img 
            src={item.image} 
            alt={item.label} 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
          />
        </div>
        
        {/* Footer Area: Progress Bar OR Destination Code */}
        <div className="mt-3 w-full">
             {item.progress !== undefined ? (
                 <div className="w-full">
                     <div className="flex justify-between items-end mb-1">
                        <span className="text-[8px] font-bold text-stone-400 uppercase tracking-wider">Completo</span>
                        <span className="text-[8px] font-bold text-stone-900">{item.progress}%</span>
                     </div>
                     <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden border border-stone-200/50">
                        <div 
                            className="h-full bg-green-500 rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${item.progress}%` }} 
                        />
                     </div>
                 </div>
             ) : (
                 <span className={`font-mono text-[10px] tracking-[0.2em] transition-colors ${isSelected ? 'text-red-800 font-bold' : 'text-stone-400 group-hover:text-stone-600'}`}>
                     {item.code || 'EXP-01'}
                 </span>
             )}
        </div>
        
        {/* Decorative cuts */}
        <div className={`absolute top-[39px] -left-[1px] w-2 h-4 border-r rounded-r-full ${isSelected ? 'bg-red-50 border-red-200' : 'bg-white border-stone-200'}`} />
        <div className={`absolute top-[39px] -right-[1px] w-2 h-4 border-l rounded-l-full ${isSelected ? 'bg-red-50 border-red-200' : 'bg-white border-stone-200'}`} />
      </div>
    </div>
  );
};

interface CityTagsProps {
  items: TagItem[];
  onSelect: (id: string) => void;
  selectedId?: string;
}

export const CityTags: React.FC<CityTagsProps> = ({ items, onSelect, selectedId }) => {
  return (
    <div className="w-full overflow-x-auto pb-12 pt-8 hide-scrollbar bg-stone-50/50">
      <div className="flex space-x-6 sm:space-x-8 px-4 sm:px-6 lg:px-8 min-w-max items-center">
        {items.map((item, idx) => (
          <TagShape 
            key={item.id} 
            index={idx}
            item={item}
            onClick={() => onSelect(item.id)}
            isSelected={selectedId === item.id}
          />
        ))}
      </div>
    </div>
  );
};