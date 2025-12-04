export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  savedPlaceIds: string[];
  visitedPlaceIds: string[];
  savedCollectionIds: string[];
  joinedAt: string;
}

export interface PlaceItem {
  id: string;
  title: string;
  type: string; // e.g., "Wine Bar", "Vineyard", "Red Wine", "Bistro"
  address?: string; // Optional now (e.g. for a specific wine bottle)
  city?: string;
  description: string; // The presentation text
  images: string[];
  perfectFor: string[]; // e.g., "Date Night", "Groups"
  reserveUrl?: string; // Buy / Reserve
  isSaved?: boolean; // Legacy/Default state
  isVisited?: boolean; // Legacy/Default state
  priceLevel?: string; // e.g., "$$", "$$$"
  linkToCollectionId?: string; // Optional: Clicking title leads to another collection
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[]; // Changed to array for carousel/gallery headers
  authors: Author[]; // Changed to array for multiple writers
  items: PlaceItem[];
  type: string; // e.g. "City Guide", "Hit List", "Wine Selection"
  perfectFor: string[]; // Tags for the collection itself
  isSaved?: boolean; // Legacy/Default state
  createdAt?: string;
  
  // New Guide Structure Fields
  guideGroup?: 'essential' | 'terroir'; // Level 1 vs Level 2
  region?: string; // For Level 2 filtering (e.g. "Montevideo", "Punta del Este")
  subcategory?: string; // Inside terroir (e.g. "Onde Ficar", "Onde Comer")
}

export interface Guide {
  title: string;
  subtitle: string;
  location: string;
  imageUrl: string;
  tags: string[];
}

// Keeping for legacy support or AI usage
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  places?: PlaceSource[];
  isLoading?: boolean;
}

export interface PlaceSource {
  title: string;
  uri: string;
  address?: string;
  rating?: number;
}