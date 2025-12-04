import React, { useState, useEffect } from 'react';
import { Collection, PlaceItem, User } from '../types';

interface CollectionDetailProps {
  collection: Collection;
  initialScrollToId?: string;
  onBack: () => void;
  user: User | null;
  onToggleCollectionSave: (id: string) => void;
  onTogglePlaceSave: (id: string) => void;
  onTogglePlaceVisit: (id: string) => void;
}

export const CollectionDetail: React.FC<CollectionDetailProps> = ({ 
  collection, 
  initialScrollToId,
  onBack,
  user,
  onToggleCollectionSave,
  onTogglePlaceSave,
  onTogglePlaceVisit
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Calculate progress based on USER state
  const visitedCount = collection.items.filter(i => user?.visitedPlaceIds.includes(i.id)).length;
  const totalCount = collection.items.length;
  const progressPercentage = Math.round((visitedCount / totalCount) * 100);
  
  const isCollectionSaved = user?.savedCollectionIds.includes(collection.id) || false;

  useEffect(() => {
    if (initialScrollToId) {
      setTimeout(() => {
        scrollToPlace(initialScrollToId);
      }, 100);
    }
  }, [initialScrollToId]);

  const scrollToPlace = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveId(id);
      element.classList.add('ring-2', 'ring-red-800', 'ring-offset-4', 'rounded-lg');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-red-800', 'ring-offset-4', 'rounded-lg');
      }, 2000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Sticky Nav */}
      <div className="border-b border-stone-100 sticky top-16 z-30 bg-white/95 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <button 
                onClick={onBack}
                className="text-[10px] sm:text-xs font-bold text-stone-500 hover:text-red-800 tracking-widest uppercase flex items-center group"
            >
                <span className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center mr-2 group-hover:bg-red-50 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </span>
                Voltar
            </button>
            
            <div className="flex items-center space-x-4">
                <div className="hidden sm:flex flex-col items-end mr-4">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Seu Progresso</span>
                    <div className="w-32 h-1.5 bg-stone-100 rounded-full mt-1.5 overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${progressPercentage}%` }} 
                        />
                    </div>
                </div>
                <button 
                    onClick={() => onToggleCollectionSave(collection.id)}
                    className={`text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full border transition-all duration-300 ${isCollectionSaved ? 'bg-stone-900 text-white border-stone-900 shadow-lg' : 'bg-white text-stone-900 border-stone-200 hover:border-stone-900'}`}
                >
                    {isCollectionSaved ? 'Salvo' : 'Salvar'}
                </button>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT COLUMN: Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            
            {/* HEADER */}
            <header className="mb-16">
              <div className="flex items-center space-x-3 mb-6">
                <span className="px-3 py-1 bg-red-50 text-red-800 text-[10px] font-black uppercase tracking-widest rounded-sm">
                    {collection.type}
                </span>
                <span className="text-stone-300 text-xs">|</span>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                    {collection.items.length} Experiências
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black serif text-stone-900 leading-[0.9] tracking-tighter mb-8">
                {collection.title}
              </h1>
              <p className="text-xl sm:text-2xl text-stone-600 font-serif italic mb-10 leading-relaxed max-w-2xl border-l-4 border-red-800 pl-6">
                {collection.subtitle}
              </p>
              
              {/* Authors */}
              <div className="flex items-center py-6 border-t border-b border-stone-100 mb-10">
                <div className="flex -space-x-3 mr-4">
                    {collection.authors.map(author => (
                        <img 
                            key={author.id}
                            src={author.avatarUrl} 
                            alt={author.name} 
                            className="w-12 h-12 rounded-full object-cover ring-4 ring-white shadow-sm" 
                        />
                    ))}
                </div>
                <div className="flex flex-col justify-center">
                     <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-0.5">Curadoria por</span>
                    <span className="text-sm font-bold text-stone-900 font-serif">
                        {collection.authors.map(a => a.name).join(' & ')}
                    </span>
                </div>
              </div>

              {/* Main Gallery Grid - Masonry style */}
              <div className="grid grid-cols-12 gap-2 mb-12 rounded-2xl overflow-hidden shadow-2xl shadow-stone-200">
                <div className="col-span-12 sm:col-span-8 aspect-[4/3] sm:aspect-auto sm:h-[400px]">
                     <img src={collection.images[0]} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-2 h-full sm:h-[400px]">
                    <div className="h-[200px] sm:h-full relative overflow-hidden">
                        <img src={collection.images[1] || collection.images[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="h-[200px] sm:h-full relative overflow-hidden">
                        <img src={collection.images[2] || collection.images[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                </div>
              </div>

              {/* Intro & Tags */}
              <div 
                className="prose prose-stone prose-lg max-w-none mb-10 font-serif text-stone-700 leading-loose first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]"
                dangerouslySetInnerHTML={{ __html: collection.description }}
              />
              
              <div className="flex flex-wrap gap-2 mb-16">
                 {collection.perfectFor.map(tag => (
                     <span key={tag} className="px-4 py-1.5 border border-stone-200 rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-widest hover:border-red-800 hover:text-red-800 transition-colors cursor-default">
                         {tag}
                     </span>
                 ))}
              </div>
            </header>

            {/* ITEMS LIST */}
            <div className="space-y-24 relative">
                {/* Line connector styling could go here */}
                
                {collection.items.map((item, index) => {
                    const isItemSaved = user?.savedPlaceIds.includes(item.id) || false;
                    const isItemVisited = user?.visitedPlaceIds.includes(item.id) || false;

                    return (
                    <div key={item.id} id={item.id} className="scroll-mt-40 group">
                        
                        {/* Item Header */}
                        <div className="flex items-start mb-8 relative">
                            {/* Sticky Number */}
                            <div className="absolute -left-4 sm:-left-12 top-0 bottom-0 border-l border-stone-100 hidden sm:block" />
                            
                            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-stone-900 text-white font-black text-xl mr-6 flex-shrink-0 font-serif shadow-lg shadow-stone-300 z-10 relative">
                                {index + 1}
                            </span>
                            
                            <div className="flex-1 pt-1">
                                {item.linkToCollectionId ? (
                                    <a href={`#collection-${item.linkToCollectionId}`} className="group-hover:text-red-800 transition-colors cursor-pointer block">
                                        <h2 className="text-3xl sm:text-4xl font-black serif text-stone-900 inline border-b-2 border-transparent hover:border-red-800 transition-all">
                                            {item.title}
                                        </h2>
                                        <span className="ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-stone-100 text-stone-500 align-middle">
                                            Ver Coleção <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                        </span>
                                    </a>
                                ) : (
                                    <h2 className="text-3xl sm:text-4xl font-black serif text-stone-900 leading-tight">
                                        {item.title}
                                    </h2>
                                )}
                                
                                <div className="flex items-center mt-2 space-x-2">
                                     {item.type && <span className="text-xs font-bold text-red-800 uppercase tracking-widest">{item.type}</span>}
                                     {item.city && (
                                         <>
                                            <span className="text-stone-300">|</span>
                                            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">{item.city}</span>
                                         </>
                                     )}
                                     {item.address && (
                                        <>
                                            <span className="text-stone-300">|</span>
                                            <span className="text-xs text-stone-500 truncate max-w-[200px]">{item.address}</span>
                                        </>
                                     )}
                                </div>
                            </div>

                            {/* Actions Desktop */}
                            <div className="hidden sm:flex space-x-2 ml-4">
                                <button 
                                    onClick={() => onTogglePlaceSave(item.id)}
                                    className={`p-3 rounded-full transition-all duration-300 ${isItemSaved ? 'text-red-800 bg-red-50 shadow-inner' : 'text-stone-300 hover:text-stone-600 hover:bg-stone-50'}`}
                                >
                                    <svg className="w-5 h-5" fill={isItemSaved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                </button>
                                <button 
                                    onClick={() => onTogglePlaceVisit(item.id)}
                                    className={`p-3 rounded-full transition-all duration-300 ${isItemVisited ? 'text-green-600 bg-green-50 shadow-inner' : 'text-stone-300 hover:text-stone-600 hover:bg-stone-50'}`}
                                    title="Marcar como vivido"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </button>
                            </div>
                        </div>

                        {/* Item Body - Side by Side */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pl-0 sm:pl-[72px]">
                            {/* Image Side */}
                            <div className="relative group/image">
                                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg bg-stone-100">
                                    <img 
                                        src={item.images[0]} 
                                        alt={item.title} 
                                        className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-700 ease-out" 
                                    />
                                    <div className="absolute inset-0 ring-1 ring-black/5 rounded-lg pointer-events-none" />
                                </div>
                                
                                {/* Mobile Actions */}
                                <div className="flex sm:hidden justify-between items-center mt-3 px-1">
                                    <div className="flex space-x-4">
                                        <button onClick={() => onTogglePlaceSave(item.id)} className={`text-xs font-bold flex items-center ${isItemSaved ? 'text-red-800' : 'text-stone-500'}`}>
                                            <svg className="w-4 h-4 mr-1" fill={isItemSaved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                            {isItemSaved ? 'Salvo' : 'Salvar'}
                                        </button>
                                        <button onClick={() => onTogglePlaceVisit(item.id)} className={`text-xs font-bold flex items-center ${isItemVisited ? 'text-green-600' : 'text-stone-500'}`}>
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                            {isItemVisited ? 'Visto' : 'Marcar'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Text Side */}
                            <div className="flex flex-col">
                                <div 
                                    className="prose prose-stone text-stone-600 leading-relaxed mb-8"
                                    dangerouslySetInnerHTML={{ __html: item.description }}
                                />

                                <div className="mb-8">
                                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3">O que esperar</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {item.perfectFor.map(tag => (
                                            <span key={tag} className="text-xs text-stone-600 bg-stone-100 border border-transparent px-2.5 py-1 rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-stone-100 flex items-center justify-between">
                                    {item.reserveUrl ? (
                                        <a 
                                            href={item.reserveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest rounded hover:bg-red-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                                        >
                                            {item.priceLevel ? `Reservar (${item.priceLevel})` : 'Reservar / Comprar'}
                                        </a>
                                    ) : (
                                         <span className="text-xs font-bold text-stone-300 uppercase tracking-widest italic">Apenas walk-in</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    );
                })}
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
            <div className="sticky top-40 space-y-8">
                
                {/* Progress Widget */}
                <div className="bg-stone-50 rounded-2xl p-8 border border-stone-200/60 shadow-sm">
                    <div className="flex justify-between items-end mb-4">
                        <h3 className="font-serif font-bold text-2xl text-stone-900">Seu Progresso</h3>
                        <span className="text-2xl font-black text-stone-300">{progressPercentage}%</span>
                    </div>
                    <div className="w-full h-3 bg-stone-200 rounded-full overflow-hidden mb-4 shadow-inner">
                        <div className="h-full bg-green-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: `${progressPercentage}%` }} />
                    </div>
                    <p className="text-sm text-stone-500 leading-relaxed">
                        Você já viveu <strong className="text-stone-900">{visitedCount}</strong> de {totalCount} experiências exclusivas desta coleção.
                    </p>
                </div>

                {/* TOC */}
                <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-xl shadow-stone-200/50">
                    <h3 className="font-black text-xs uppercase tracking-widest text-stone-400 mb-6 border-b border-stone-100 pb-2">Índice da Coleção</h3>
                    <ul className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                        {collection.items.map((item, index) => {
                             const isItemVisited = user?.visitedPlaceIds.includes(item.id) || false;
                             return (
                                <li key={item.id} className="flex items-start group cursor-pointer" onClick={() => scrollToPlace(item.id)}>
                                    <span className={`font-mono text-xs mt-1 mr-3 min-w-[20px] ${isItemVisited ? 'text-green-500 font-bold' : 'text-stone-300'}`}>
                                        {isItemVisited ? '✓' : String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div className="flex-1">
                                        <span className={`text-sm transition-colors leading-snug block ${activeId === item.id ? 'font-bold text-red-800' : 'font-medium text-stone-600 group-hover:text-stone-900'}`}>
                                            {item.title}
                                        </span>
                                        {item.city && <span className="text-[10px] uppercase font-bold text-stone-300 group-hover:text-stone-400 transition-colors">{item.city}</span>}
                                    </div>
                                </li>
                             );
                        })}
                    </ul>
                </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};