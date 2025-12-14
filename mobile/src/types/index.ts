// TypeScript types for the application

export interface User {
  uid: string;
  email?: string;
  phone?: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
}

export interface Dog {
  id: string;
  userId: string;
  name: string;
  breed: string;
  birthDate: string;
  photoURL?: string;
  description?: string;
  createdAt: Date;
}

export interface Place {
  id: string;
  name: string;
  description?: string;
  address: string;
  category: 'wybieg' | 'wybieg_zamkniety' | 'restauracja' | 'hotel' | 'inne';
  categoryDescription?: string; // For 'inne' category
  latitude: number;
  longitude: number;
  createdBy: string;
  photos?: string[];
  website?: string;
  phone?: string;
  openingHours?: string;
  upVotes: number;
  downVotes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserVote {
  id: string;
  userId: string;
  placeId: string;
  voteType: 'up' | 'down';
}

export interface Opinion {
  id: string;
  userId: string;
  placeId: string;
  dogIds: string[];
  rating: number; // 1-5
  text?: string;
  photos: string[];
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface Dog sState {
  dogs: Dog[];
  selectedDog: Dog | null;
  loading: boolean;
  error: string | null;
}

export interface PlacesState {
  places: Place[];
  selectedPlace: Place | null;
  loading: boolean;
  error: string | null;
  filter: PlaceFilter;
}

export interface PlaceFilter {
  categories: string[];
  radius: number;
  latitude?: number;
  longitude?: number;
  searchQuery?: string;
}

export interface OpinionsState {
  opinions: Opinion[];
  loading: boolean;
  error: string | null;
}
