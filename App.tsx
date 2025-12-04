import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CityTags, TagItem } from './components/CityTags';
import { CarouselSection } from './components/CarouselSection';
import { CollectionDetail } from './components/CollectionDetail';
import { PlaceDetail } from './components/PlaceDetail';
import { Concierge } from './components/Concierge';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { UserProfile } from './components/UserProfile';
import { Collection, PlaceItem, User } from './types';
import { storageService } from './services/storage';
import { authService } from './services/auth';

type ViewState = 'home' | 'concierge' | 'collection' | 'place' | 'admin' | 'profile';

// Mapeamento manual de imagens para os Terroirs (Regiões)
const REGION_IMAGES: Record<string, string> = {
  'Montevidéu': 'https://images.unsplash.com/photo-1574950578143-a58c68bb34b5?q=80&w=600',
  'Punta del Este': 'https://images.unsplash.com/photo-1528823872057-9c018a7a7553?q=80&w=600',
  'Canelones': 'https://images.unsplash.com/photo-1534234828563-025083a72558?q=80&w=600',
  'Carmelo': 'https://images.unsplash.com/photo-1533552079361-9c606558667a?q=80&w=600',
  'José Ignacio': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600',
  'Garzón': 'https://images.unsplash.com/photo-1572576172210-a28514930355?q=80&w=600'
};

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<PlaceItem | null>(null);
  const [scrollTargetId, setScrollTargetId] = useState<string | undefined>(undefined);
  
  // State Level 2 (Terroirs)
  const [selectedTerroir, setSelectedTerroir] = useState<string | null>(null);
  
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Load data & User
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await storageService.getCollections();
      setCollections(data);
      
      const currentUser = authService.getCurrentUser();
      setUser(currentUser);
      setIsLoading(false);
    };

    loadData();
  }, [view]); 

  // --- DERIVED DATA ---
  
  // Level 1: Essentials
  const essentialCollections = collections.filter(c => c.guideGroup === 'essential');
  
  // Create Tags for Level 1 Summary with Progress
  const essentialTags: TagItem[] = essentialCollections.map(col => {
      const total = col.items.length;
      const visited = col.items.filter(i => user?.visitedPlaceIds.includes(i.id)).length;
      const progress = total > 0 ? Math.round((visited / total) * 100) : 0;

      return {
          id: col.id,
          label: col.title,
          image: col.images[0],
          progress: progress
      };
  });
  
  // Level 2: Terroirs Logic
  // Get unique regions from collections marked as 'terroir'
  const terroirCollections = collections.filter(c => c.guideGroup === 'terroir');
  const availableRegions = Array.from(new Set(terroirCollections.map(c => c.region).filter(Boolean) as string[]));
  
  // Build TagItems for CityTags component
  const terroirTags: TagItem[] = availableRegions.map((region, idx) => ({
    id: region,
    label: region,
    image: REGION_IMAGES[region] || 'https://picsum.photos/400/600', // Fallback
    code: `UY-0${idx + 1}`
  }));

  // Filter collections based on selected terroir tag
  const displayedTerroirCollections = selectedTerroir 
    ? terroirCollections.filter(c => c.region === selectedTerroir)
    : [];

  // Global Progress Calc
  const allItems = collections.flatMap(c => c.items);
  const uniqueItemIds = new Set(allItems.map(i => i.id));
  const totalItems = uniqueItemIds.size;
  const userVisitedCount = user?.visitedPlaceIds.filter(id => uniqueItemIds.has(id)).length || 0;
  const globalProgress = totalItems > 0 ? Math.round((userVisitedCount / totalItems) * 100) : 0;


  const handleCollectionClick = (collectionId: string) => {
    const col = collections.find(c => c.id === collectionId);
    if (col) {
      setSelectedCollection(col);
      setScrollTargetId(undefined); 
      setView('collection');
      window.scrollTo(0, 0);
    }
  };

  const handlePlaceClick = (place: PlaceItem) => {
    const parentCollection = collections.find(c => c.items.some(i => i.id === place.id));
    if (parentCollection) {
      setSelectedCollection(parentCollection);
      setScrollTargetId(place.id); 
      setView('collection');
      window.scrollTo(0, 0);
    }
  };
  
  const handlePlaceDetailClick = (place: PlaceItem) => {
      setSelectedPlace(place);
      setView('place');
      window.scrollTo(0, 0);
  }

  const navigateHome = () => {
    setView('home');
    setSelectedCollection(null);
    setSelectedPlace(null);
    setScrollTargetId(undefined);
  };
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        // Adjust offset for sticky header
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
  };

  // --- AUTH ACTIONS ---
  const requireAuth = (): boolean => {
    if (!user) {
      setIsAuthModalOpen(true);
      return false;
    }
    return true;
  };

  const handleToggleCollectionSave = async (collectionId: string) => {
    if (!requireAuth() || !user) return;
    const isSaved = user.savedCollectionIds.includes(collectionId);
    const newIds = isSaved 
      ? user.savedCollectionIds.filter(id => id !== collectionId)
      : [...user.savedCollectionIds, collectionId];
    
    const updatedUser = { ...user, savedCollectionIds: newIds };
    setUser(updatedUser);
    await authService.updateUser(updatedUser);
  };

  const handleTogglePlaceSave = async (placeId: string) => {
    if (!requireAuth() || !user) return;
    const isSaved = user.savedPlaceIds.includes(placeId);
    const newIds = isSaved 
      ? user.savedPlaceIds.filter(id => id !== placeId)
      : [...user.savedPlaceIds, placeId];
    
    const updatedUser = { ...user, savedPlaceIds: newIds };
    setUser(updatedUser);
    await authService.updateUser(updatedUser);
  };

  const handleTogglePlaceVisit = async (placeId: string) => {
     if (!requireAuth() || !user) return;
    const isVisited = user.visitedPlaceIds.includes(placeId);
    const newIds = isVisited 
      ? user.visitedPlaceIds.filter(id => id !== placeId)
      : [...user.visitedPlaceIds, placeId];
    
    const updatedUser = { ...user, visitedPlaceIds: newIds };
    setUser(updatedUser);
    await authService.updateUser(updatedUser);
  };

  if (isLoading && view === 'home') {
      return (
          <div className="min-h-screen flex items-center justify-center bg-white">
              <div className="text-center">
                  <div className="w-16 h-16 border-4 border-red-800 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-stone-500 font-serif animate-pulse">Carregando adega...</p>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-red-100">
      <Header 
        activePage={view === 'concierge' ? 'concierge' : 'home'} 
        onNavigate={(page) => page === 'home' ? navigateHome() : setView('concierge')} 
        user={user}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onProfileClick={() => setView('profile')}
      />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(u) => setUser(u)}
      />

      {view === 'home' && (
        <main className="pb-16">
            
            {/* --- HERO / HEADLINE --- */}
            <div className="py-12 sm:py-16 px-4 text-center border-b border-stone-100 bg-stone-50/30">
                <h5 className="text-xs font-bold tracking-[0.2em] uppercase text-red-800 mb-4">Guia da Temporada</h5>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black serif text-stone-900 max-w-4xl mx-auto leading-tight mb-8">
                   Uruguay 2025-26: <br/>Complete seu álbum de coleções.
                </h1>
                
                {/* Global Progress Bar */}
                <div className="max-w-md mx-auto bg-white p-4 rounded-xl shadow-sm border border-stone-200">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Seu Álbum</span>
                        <span className="text-sm font-black text-stone-900">{globalProgress}%</span>
                    </div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-800 rounded-full transition-all duration-1000" style={{ width: `${globalProgress}%` }} />
                    </div>
                </div>
            </div>

            {/* --- NÍVEL 1: ESSENCIAIS (Vertical List) --- */}
            <div className="pt-12 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                     <h2 className="text-2xl font-bold serif text-stone-900 border-l-4 border-red-800 pl-4">
                        Nível 1: Uruguai Essencial
                     </h2>
                     <p className="text-stone-500 mt-2 pl-5 max-w-2xl">
                         As coleções fundamentais para entender o vinho uruguaio. Comece por aqui.
                     </p>
                </div>

                {/* VISUAL SUMMARY OF LEVEL 1 (TAGS) */}
                <CityTags 
                    items={essentialTags} 
                    onSelect={(id) => scrollToSection(`collection-section-${id}`)}
                />

                <div className="space-y-4 mt-8">
                    {essentialCollections.map((collection) => (
                        <div key={collection.id} id={`collection-section-${collection.id}`}>
                            <CarouselSection 
                                collection={collection} 
                                onCollectionClick={handleCollectionClick}
                                onPlaceClick={handlePlaceClick}
                                user={user}
                                onTogglePlaceSave={handleTogglePlaceSave}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* --- NÍVEL 2: TERROIRS (Tags Selector) --- */}
            <div className="py-16 bg-stone-50 border-t border-stone-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
                     <h2 className="text-3xl font-bold serif text-stone-900 mb-4">
                        Nível 2: Explore pelos Terroirs
                     </h2>
                     <p className="text-stone-500 max-w-2xl mx-auto mb-8">
                         Escolha uma região para desbloquear as coleções locais de bodegas, restaurantes e estadias.
                     </p>
                </div>

                {/* Tags acting as Filter */}
                <CityTags 
                    items={terroirTags} 
                    onSelect={(regionId) => setSelectedTerroir(regionId)} 
                    selectedId={selectedTerroir || undefined}
                />

                {/* Filtered Collections Output */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 min-h-[300px]">
                    {selectedTerroir ? (
                        displayedTerroirCollections.length > 0 ? (
                            <div className="space-y-12 animate-fade-in">
                                {displayedTerroirCollections.map((collection) => (
                                    <CarouselSection 
                                        key={collection.id}
                                        collection={collection} 
                                        onCollectionClick={handleCollectionClick}
                                        onPlaceClick={handlePlaceClick}
                                        user={user}
                                        onTogglePlaceSave={handleTogglePlaceSave}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-stone-200">
                                <p className="text-stone-400">Em breve: Novas coleções para {selectedTerroir}.</p>
                            </div>
                        )
                    ) : (
                        <div className="text-center py-12">
                             <p className="text-stone-400 text-sm uppercase tracking-widest">Selecione uma tag acima para ver o guia regional</p>
                        </div>
                    )}
                </div>
            </div>

            {/* --- CONCIERGE CTA --- */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 mb-12">
              <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer" onClick={() => setView('concierge')}>
                <div className="absolute inset-0">
                    <img src="https://picsum.photos/id/76/1200/600" alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-30 transition-opacity" />
                </div>
                <div className="relative p-12 sm:p-16 text-center">
                    <h3 className="text-3xl sm:text-4xl font-bold text-white serif mb-4">
                      Planejamento Personalizado?
                    </h3>
                    <p className="text-stone-300 mb-8 text-lg max-w-2xl mx-auto">
                      Nosso Concierge IA conhece todos os segredos. Peça um roteiro dia-a-dia para sua viagem.
                    </p>
                    <button
                        className="px-8 py-3 bg-white text-stone-900 font-bold rounded-full hover:bg-red-800 hover:text-white transition-all"
                    >
                        Falar com Concierge
                    </button>
                </div>
              </div>
            </div>
        </main>
      )}

      {/* --- OUTRAS VIEWS (Collection, Place, etc) --- */}
      {view === 'collection' && selectedCollection && (
        <CollectionDetail 
          collection={selectedCollection} 
          initialScrollToId={scrollTargetId}
          onBack={navigateHome}
          user={user}
          onToggleCollectionSave={handleToggleCollectionSave}
          onTogglePlaceSave={handleTogglePlaceSave}
          onTogglePlaceVisit={handleTogglePlaceVisit}
        />
      )}

      {view === 'place' && selectedPlace && (
        <PlaceDetail 
            place={selectedPlace}
            onBack={() => {
                const parent = collections.find(c => c.items.some(i => i.id === selectedPlace.id));
                if (parent) {
                    setSelectedCollection(parent);
                    setView('collection');
                } else {
                    navigateHome();
                }
            }}
            user={user}
            onToggleSave={handleTogglePlaceSave}
            onToggleVisit={handleTogglePlaceVisit}
        />
      )}

      {view === 'concierge' && (
        <Concierge />
      )}

      {view === 'admin' && (
        <AdminDashboard />
      )}

      {view === 'profile' && user && (
          <UserProfile 
            user={user}
            allCollections={collections}
            onLogout={async () => {
                await authService.logout();
                setUser(null);
                setView('home');
            }}
            onNavigateHome={navigateHome}
            onCollectionClick={handleCollectionClick}
            onPlaceClick={handlePlaceDetailClick}
          />
      )}

      <footer className="bg-white border-t border-stone-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <span className="serif text-xl font-bold text-stone-900 tracking-tight">
              Wine Locals<span className="text-red-800">.</span>
            </span>
          <p className="text-stone-400 text-sm mt-4">&copy; 2024 Wine Locals. Beba com moderação.</p>
          <button onClick={() => setView('admin')} className="mt-4 text-xs text-stone-300 hover:text-stone-500">
            Login Admin
          </button>
        </div>
      </footer>
    </div>
  );
}