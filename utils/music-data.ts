import { Artist, Genre, Playlist, Track } from '@/types';

// Mock Genres
export const GENRES: Genre[] = [
  { id: '1', name: 'Hip Hop' },
  { id: '2', name: 'R&B' },
  { id: '3', name: 'Pop' },
  { id: '4', name: 'Rock' },
  { id: '5', name: 'Electronic' },
  { id: '6', name: 'Jazz' },
  { id: '7', name: 'Country' },
  { id: '8', name: 'Indie' },
];

// Mock Artists
export const MOCK_ARTISTS: Artist[] = [
  {
    id: '1',
    name: 'The Weeknd',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    genres: ['R&B', 'Pop', 'Hip Hop'],
    isFollowing: false,
  },
  {
    id: '2',
    name: 'Dua Lipa',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&h=200&fit=crop',
    genres: ['Pop', 'Electronic'],
    isFollowing: false,
  },
  {
    id: '3',
    name: 'Drake',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop',
    genres: ['Hip Hop', 'R&B'],
    isFollowing: false,
  },
  {
    id: '4',
    name: 'Billie Eilish',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop',
    genres: ['Pop', 'Indie'],
    isFollowing: false,
  },
  {
    id: '5',
    name: 'Travis Scott',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=200&h=200&fit=crop',
    genres: ['Hip Hop', 'Electronic'],
    isFollowing: false,
  },
];

// Mock Tracks
export const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    name: 'Blinding Lights',
    artist: MOCK_ARTISTS[0],
    album: {
      id: '1',
      name: 'After Hours',
      image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?w=300&h=300&fit=crop',
      releaseDate: '2019-11-29',
    },
    duration: 200,
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?w=300&h=300&fit=crop',
    isSaved: false,
  },
  {
    id: '2',
    name: 'Levitating',
    artist: MOCK_ARTISTS[1],
    album: {
      id: '2',
      name: 'Future Nostalgia',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      releaseDate: '2020-03-27',
    },
    duration: 203,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    isSaved: false,
  },
  {
    id: '3',
    name: 'One Dance',
    artist: MOCK_ARTISTS[2],
    album: {
      id: '3',
      name: 'Views',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=300&fit=crop',
      releaseDate: '2016-04-29',
    },
    duration: 212,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=300&fit=crop',
    isSaved: false,
  },
  {
    id: '4',
    name: 'bad guy',
    artist: MOCK_ARTISTS[3],
    album: {
      id: '4',
      name: 'When We All Fall Asleep',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      releaseDate: '2019-03-29',
    },
    duration: 194,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    isSaved: false,
  },
  {
    id: '5',
    name: 'SICKO MODE',
    artist: MOCK_ARTISTS[4],
    album: {
      id: '5',
      name: 'Astroworld',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
      releaseDate: '2018-08-03',
    },
    duration: 312,
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    isSaved: false,
  },
];

// Mock Playlists
export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: '1',
    name: 'New Music Friday',
    description: 'Fresh tracks dropped this week',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    tracks: MOCK_TRACKS.slice(0, 3),
    isSaved: false,
  },
  {
    id: '2',
    name: 'Vibes',
    description: 'Good music for any mood',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop',
    tracks: MOCK_TRACKS.slice(1, 4),
    isSaved: false,
  },
  {
    id: '3',
    name: 'Hip Hop Essentials',
    description: 'The best hip hop tracks of all time',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: [MOCK_TRACKS[2], MOCK_TRACKS[4]],
    isSaved: false,
  },
];

// Mock API functions for music discovery
export const musicAPI = {
  // Home & Discovery
  getRecommendedPlaylists: async (genres: string[]): Promise<Playlist[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_PLAYLISTS;
  },
  getTrendingTracks: async (genres: string[]): Promise<Track[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_TRACKS;
  },
  getSuggestedArtists: async (genres: string[], limit: number = 5): Promise<Artist[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_ARTISTS.slice(0, limit);
  },

  // Search
  searchTracks: async (query: string): Promise<Track[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_TRACKS.filter((track) =>
      track.name.toLowerCase().includes(query.toLowerCase())
    );
  },
  searchArtists: async (query: string): Promise<Artist[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_ARTISTS.filter((artist) =>
      artist.name.toLowerCase().includes(query.toLowerCase())
    );
  },

  // Library
  getUserPlaylists: async (): Promise<Playlist[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_PLAYLISTS.slice(0, 2);
  },
  getSavedTracks: async (): Promise<Track[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_TRACKS.slice(0, 3);
  },
  getFollowedArtists: async (limit: number = 6): Promise<Artist[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_ARTISTS.slice(0, limit);
  },

  // Profile & User Actions
  updateUserProfile: async (data: Record<string, any>): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  },
  saveTrack: async (trackId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  followArtist: async (artistId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
};
