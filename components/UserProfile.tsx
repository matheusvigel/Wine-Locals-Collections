import React from 'react';
import { User, Collection, PlaceItem } from '../types';
import { PlaceCard } from './PlaceCard';

interface UserProfileProps {
  user: User;
  allCollections: Collection[];
  onLogout: () => void;
  onNavigateHome: () => void;
  onCollectionClick: (id: string) => void;
  onPlaceClick: (place: PlaceItem) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ 
  user, 
  allCollections, 
  onLogout, 
  onNavigateHome,
  onCollectionClick,
  onPlaceClick
}) => {
  // Calculate Stats
  const visitedPlacesCount = user.visitedPlaceIds.length;
  const savedPlacesCount = user.savedPlaceIds.length;
  
  // Resolve Saved Collections
  const savedCollections = allCollections.filter(c => user.savedCollectionIds.includes(c.id));

  // Resolve Visited Places (flatten from all collections)
  const allPlaces = allCollections.flatMap(c => c.items);
  const visitedPlaces = allPlaces.filter(p => user.visitedPlaceIds.includes(p.id));
  
  // Deduplicate visited places (in case same place exists in multiple collections)
  const uniqueVisitedPlaces = Array.from(new Map<string, PlaceItem>(visitedPlaces.map(item => [item.id, item])).values());

  return (
    <div className="min-h-screen bg-stone-100 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header / Nav */}
        <div className="flex justify-between items-center mb-8">
           <button 
            onClick={onNavigateHome}
            className="text-sm font-bold text-stone-500 hover:text-red-800 flex items-center"
          >
             <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
             Voltar
          </button>
          <button 
            onClick={onLogout}
            className="text-sm font-medium text-stone-400 hover:text-stone-900 underline"
          >
            Sair da conta
          </button>
        </div>

        {/* Passport Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200 mb-12">
            <div className="bg-stone-900 px-8 py-12 sm:px-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
                     <svg width="300" height="300" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
                </div>
                <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                    <img 
                        src={user.avatarUrl} 
                        alt={user.name} 
                        className="w-24 h-24 rounded-full border-4 border-white/20 mb-4 sm:mb-0 sm:mr-8"
                    />
                    <div>
                        <h1 className="text-3xl font-black serif mb-1">{user.name}</h1>
                        <p className="text-stone-400 text-sm uppercase tracking-widest mb-6">Wine Local Member desde {new Date(user.joinedAt).getFullYear()}</p>
                        
                        <div className="flex space-x-8 justify-center sm:justify-start">
                            <div>
                                <span className="block text-2xl font-bold">{visitedPlacesCount}</span>
                                <span className="text-xs text-stone-400 uppercase">Lugares Vividos</span>
                            </div>
                             <div>
                                <span className="block text-2xl font-bold">{savedPlacesCount}</span>
                                <span className="text-xs text-stone-400 uppercase">Salvos</span>
                            </div>
                             <div>
                                <span className="block text-2xl font-bold">{savedCollections.length}</span>
                                <span className="text-xs text-stone-400 uppercase">Coleções</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Saved Collections */}
        <section className="mb-16">
            <h2 className="text-2xl font-bold serif text-stone-900 mb-6 px-2">Coleções Salvas</h2>
            {savedCollections.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-stone-300">
                    <p className="text-stone-500 mb-2">Você ainda não salvou nenhuma coleção.</p>
                    <button onClick={onNavigateHome} className="text-red-800 font-bold hover:underline">Explorar Coleções</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedCollections.map(col => (
                        <div 
                            key={col.id} 
                            onClick={() => onCollectionClick(col.id)}
                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group border border-stone-100"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img src={col.images[0]} alt={col.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-4">
                                <span className="text-[10px] font-bold text-red-800 uppercase tracking-widest">{col.type}</span>
                                <h3 className="font-bold serif text-lg text-stone-900 leading-tight mt-1 group-hover:text-red-800 transition-colors">{col.title}</h3>
                                <p className="text-xs text-stone-400 mt-2">{col.items.length} Lugares</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>

        {/* Visited Places */}
        <section>
            <h2 className="text-2xl font-bold serif text-stone-900 mb-6 px-2 flex items-center">
                Passaporte de Experiências
                <span className="ml-3 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wide">
                    {visitedPlacesCount} Carimbos
                </span>
            </h2>
            
             {uniqueVisitedPlaces.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-dashed border-stone-300">
                    <p className="text-stone-500">Marque "Já Vivi" nos lugares que você visitar para construir seu passaporte.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {uniqueVisitedPlaces.map(place => (
                        <div key={place.id} onClick={() => onPlaceClick(place)} className="cursor-pointer group">
                             <div className="aspect-square rounded-lg overflow-hidden relative mb-2">
                                <img src={place.images[0]} alt={place.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors" />
                                <div className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow-sm text-green-600">
                                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                             </div>
                             <h4 className="font-bold text-xs text-stone-900 truncate">{place.title}</h4>
                             <p className="text-[10px] text-stone-500 uppercase tracking-wider">{place.city}</p>
                        </div>
                    ))}
                </div>
            )}
        </section>

      </div>
    </div>
  );
};
