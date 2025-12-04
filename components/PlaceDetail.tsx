import React, { useState } from 'react';
import { PlaceItem, Author, User } from '../types';

interface PlaceDetailProps {
  place: PlaceItem;
  author?: Author;
  onBack: () => void;
  user: User | null;
  onToggleSave: (id: string) => void;
  onToggleVisit: (id: string) => void;
}

export const PlaceDetail: React.FC<PlaceDetailProps> = ({ 
  place, 
  author, 
  onBack,
  user,
  onToggleSave,
  onToggleVisit
}) => {
  const [activeImage, setActiveImage] = useState(0);
  
  const isSaved = user?.savedPlaceIds.includes(place.id) || false;
  const isVisited = user?.visitedPlaceIds.includes(place.id) || false;

  return (
    <div className="bg-white min-h-screen pb-12">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button 
          onClick={onBack}
          className="inline-flex items-center text-stone-500 hover:text-stone-900 transition-colors text-sm font-medium"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Voltar
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Col: Images */}
        <div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-stone-100">
            <img 
              src={place.images[activeImage]} 
              alt={place.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {place.images.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 ${activeImage === idx ? 'border-red-800' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover hover:opacity-80 transition-opacity" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Content */}
        <div>
           <div className="flex items-center space-x-2 mb-2">
             <span className="px-3 py-1 rounded-full bg-red-50 text-red-800 text-xs font-bold uppercase tracking-wide">
               {place.type}
             </span>
             {isVisited && (
               <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold uppercase tracking-wide flex items-center">
                 <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                 Visita Verificada
               </span>
             )}
           </div>

           <h1 className="text-4xl font-bold serif text-stone-900 mb-2">{place.title}</h1>
           <p className="text-stone-500 text-lg mb-6">{place.address}, {place.city}</p>

           <div className="flex space-x-4 mb-8">
              {place.reserveUrl && (
                <a 
                  href={place.reserveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-800 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-red-900 transition-all shadow-md hover:shadow-lg"
                >
                  Reservar Agora
                </a>
              )}
              <button 
                onClick={() => onToggleSave(place.id)}
                className={`flex-1 border py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center ${isSaved ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-900 hover:bg-stone-50'}`}
              >
                <svg className={`w-5 h-5 mr-2 ${isSaved ? 'text-white' : 'text-stone-400'}`} fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {isSaved ? 'Salvo' : 'Adicionar à Lista'}
              </button>
           </div>

           <div className="prose prose-stone prose-lg mb-8">
             <h3 className="serif">A Vibe</h3>
             <div dangerouslySetInnerHTML={{ __html: place.description }} />
           </div>

           <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
             <h4 className="font-bold text-stone-900 mb-4">Perfeito Para</h4>
             <div className="flex flex-wrap gap-2">
               {place.perfectFor.map(tag => (
                 <span key={tag} className="bg-white px-3 py-2 rounded-md shadow-sm text-sm text-stone-700">
                   {tag}
                 </span>
               ))}
             </div>
           </div>

           {author && (
             <div className="mt-8 pt-8 border-t border-stone-100 flex items-center justify-between text-sm text-stone-500">
                <div className="flex items-center">
                   <img src={author.avatarUrl} alt={author.name} className="w-8 h-8 rounded-full mr-3" />
                   <span>Avaliado por <span className="font-bold text-stone-900">{author.name}</span></span>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};