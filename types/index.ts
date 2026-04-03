// Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  profilePhoto?: string;
  favoriteGenres: string[];
  favoriteArtists: string[];
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignout: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (profile: Partial<User>) => Promise<void>;
}

// Music Types
export interface Track {
  id: string;
  name: string;
  artist: Artist;
  album: Album;
  duration: number;
  image: string;
  previewUrl?: string;
  isSaved?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  genres: string[];
  isFollowing?: boolean;
}

export interface Album {
  id: string;
  name: string;
  image: string;
  releaseDate: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  image: string;
  tracks: Track[];
  isSaved?: boolean;
}

export interface Genre {
  id: string;
  name: string;
  image?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}
