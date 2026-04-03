import { ArtistGrid } from '@/components/artist-card';
import { PlaylistGrid } from '@/components/playlist-card';
import { TrackList } from '@/components/track-item';
import { useAuth } from '@/contexts/auth-context';
import { usePlayer } from '@/contexts/player-context';
import { Artist, Playlist, Track } from '@/types';
import { musicAPI } from '@/utils/music-data';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';

const backgroundColor = '#0a0a0a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';
const accentColor = '#1DB954';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { play } = usePlayer();
  const { width } = useWindowDimensions();

  const isSmallScreen = width < 380;
  const horizontalPadding = isSmallScreen ? 12 : 20;

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const loadContent = async () => {
    try {
      const userGenres = user?.favoriteGenres || [];
      const [playlistsData, tracksData, artistsData] = await Promise.all([
        musicAPI.getRecommendedPlaylists(userGenres),
        musicAPI.getTrendingTracks(userGenres),
        musicAPI.getSuggestedArtists(userGenres, 6),
      ]);

      setPlaylists(playlistsData);
      setTracks(tracksData);
      setArtists(artistsData);
    } catch (error) {
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadContent();
  }, [user?.favoriteGenres]);

  const onRefresh = () => {
    setRefreshing(true);
    loadContent();
  };

  const handlePlaylistPress = (playlist: Playlist) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: { playlistId: playlist.id },
    });
  };

  const handleTrackPlay = (track: Track) => {
    play(track);
  };

  const handleTrackSave = (track: Track) => {
    const updatedTracks = tracks.map((t) =>
      t.id === track.id ? { ...t, isSaved: !t.isSaved } : t
    );
    setTracks(updatedTracks);
  };

  const handleArtistPress = (artist: Artist) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: { artistId: artist.id },
    });
  };

  const handleFollowArtist = (artistId: string) => {
    const updatedArtists = artists.map((a) =>
      a.id === artistId ? { ...a, isFollowing: !a.isFollowing } : a
    );
    setArtists(updatedArtists);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={accentColor} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
          <View>
            <Text style={[styles.greeting, { color: secondaryText, fontSize: isSmallScreen ? 12 : 14 }]}>
              {getGreeting()},
            </Text>
            <Text style={[styles.name, { color: textColor, fontSize: isSmallScreen ? 24 : 32 }]}>
              {user?.name || 'Music Lover'}
            </Text>
          </View>
        </View>

        {/* Recommended Playlists */}
        {playlists.length > 0 && (
          <View style={[styles.section, { marginVertical: isSmallScreen ? 16 : 28 }]}>
            <View style={[styles.sectionHeader, { paddingHorizontal: horizontalPadding }]}>
              <Text style={[styles.sectionTitle, { color: textColor, fontSize: isSmallScreen ? 16 : 20 }]}>
                Recommended Playlists
              </Text>
              <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={[styles.seeAll, { color: accentColor, fontSize: isSmallScreen ? 11 : 12 }]}>See All</Text>
              </TouchableOpacity>
            </View>
            <View style={{ paddingHorizontal: horizontalPadding }}>
              <PlaylistGrid
                playlists={playlists}
                onPlaylistPress={handlePlaylistPress}
              />
            </View>
          </View>
        )}

        {/* Trending Tracks */}
        {tracks.length > 0 && (
          <View style={[styles.section, { marginVertical: isSmallScreen ? 16 : 28 }]}>
            <View style={[styles.sectionHeader, { paddingHorizontal: horizontalPadding }]}>
              <Text style={[styles.sectionTitle, { color: textColor, fontSize: isSmallScreen ? 16 : 20 }]}>
                Your Top Tracks
              </Text>
              <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={[styles.seeAll, { color: accentColor, fontSize: isSmallScreen ? 11 : 12 }]}>See All</Text>
              </TouchableOpacity>
            </View>
            <TrackList
              tracks={tracks}
              onTrackPlay={handleTrackPlay}
              onTrackSave={handleTrackSave}
            />
          </View>
        )}

        {/* Suggested Artists */}
        {artists.length > 0 && (
          <View style={[styles.section, { marginVertical: isSmallScreen ? 16 : 28 }]}>
            <View style={[styles.sectionHeader, { paddingHorizontal: horizontalPadding }]}>
              <Text style={[styles.sectionTitle, { color: textColor, fontSize: isSmallScreen ? 16 : 20 }]}>
                Artists to Follow
              </Text>
              <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={[styles.seeAll, { color: accentColor, fontSize: isSmallScreen ? 11 : 12 }]}>See All</Text>
              </TouchableOpacity>
            </View>
            <ArtistGrid
              artists={artists}
              onArtistPress={handleArtistPress}
              onFollowPress={handleFollowArtist}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  header: {
    paddingVertical: 20,
  },
  greeting: {
    fontWeight: '500',
    marginBottom: 4,
  },
  name: {
    fontWeight: '800',
  },
  section: {
    paddingHorizontal: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '800',
  },
  seeAll: {
    fontWeight: '700',
  },
});
