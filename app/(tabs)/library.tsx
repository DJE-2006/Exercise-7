import { ArtistGrid } from '@/components/artist-card';
import { PlaylistGrid } from '@/components/playlist-card';
import { TrackList } from '@/components/track-item';
import { useAuth } from '@/contexts/auth-context';
import { Artist, Playlist, Track } from '@/types';
import { musicAPI } from '@/utils/music-data';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type LibraryTab = 'playlists' | 'tracks' | 'artists';

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';

export default function LibraryScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<LibraryTab>('playlists');
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLibraryContent();
  }, [user?.id]);

  const loadLibraryContent = async () => {
    try {
      setLoading(true);
      const [playlistsData, tracksData, artistsData] = await Promise.all([
        musicAPI.getUserPlaylists(),
        musicAPI.getSavedTracks(),
        musicAPI.getFollowedArtists(6),
      ]);

      setPlaylists(playlistsData);
      setTracks(tracksData);
      setArtists(artistsData);
    } catch (error) {
      
    } finally {
      setLoading(false);
    }
  };

  const handlePlaylistPress = (playlist: Playlist) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: { playlistId: playlist.id },
    });
  };

  const handleTrackPlay = (track: Track) => {};

  const handleTrackRemove = (track: Track) => {
    setTracks((prev) => prev.filter((t) => t.id !== track.id));
  };

  const handleArtistPress = (artist: Artist) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: { artistId: artist.id },
    });
  };

  const handleUnfollowArtist = (artistId: string) => {
    setArtists((prev) => prev.filter((a) => a.id !== artistId));
  };

  const TabButton = ({ label, tab }: { label: string; tab: LibraryTab }) => (
    <TouchableOpacity
      style={[
        styles.tabButton,
        activeTab === tab && {
          backgroundColor: accentColor,
        },
      ]}
      onPress={() => setActiveTab(tab)}
    >
      <Text
        style={[
          styles.tabButtonText,
          {
            color: activeTab === tab ? '#000000' : secondaryText,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Library</Text>
      </View>

      {/* Tab Navigation */}
      <View style={[styles.tabNav, { backgroundColor: cardBackground }]}>
        <TabButton label="Playlists" tab="playlists" />
        <TabButton label="Tracks" tab="tracks" />
        <TabButton label="Artists" tab="artists" />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Playlists Tab */}
        {activeTab === 'playlists' && (
          <View style={styles.tabContent}>
            {playlists.length > 0 ? (
              <>
                <Text style={[styles.countText, { color: secondaryText }]}>
                  {playlists.length} playlist{playlists.length !== 1 ? 's' : ''}
                </Text>
                <PlaylistGrid
                  playlists={playlists}
                  onPlaylistPress={handlePlaylistPress}
                />
              </>
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyIcon, { color: secondaryText }]}>
                  🎵
                </Text>
                <Text style={[styles.emptyText, { color: secondaryText }]}>
                  No playlists yet
                </Text>
                <Text style={[styles.emptySubtext, { color: secondaryText }]}>
                  Create or follow playlists to see them here
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Tracks Tab */}
        {activeTab === 'tracks' && (
          <View style={styles.tabContent}>
            {tracks.length > 0 ? (
              <>
                <Text style={[styles.countText, { color: secondaryText }]}>
                  {tracks.length} track{tracks.length !== 1 ? 's' : ''}
                </Text>
                <TrackList
                  tracks={tracks}
                  onTrackPlay={handleTrackPlay}
                  onTrackSave={handleTrackRemove}
                />
              </>
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyIcon, { color: secondaryText }]}>
                  💿
                </Text>
                <Text style={[styles.emptyText, { color: secondaryText }]}>
                  No saved tracks
                </Text>
                <Text style={[styles.emptySubtext, { color: secondaryText }]}>
                  Save tracks from Search to build your library
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Artists Tab */}
        {activeTab === 'artists' && (
          <View style={styles.tabContent}>
            {artists.length > 0 ? (
              <>
                <Text style={[styles.countText, { color: secondaryText }]}>
                  {artists.length} artist{artists.length !== 1 ? 's' : ''}
                </Text>
                <ArtistGrid
                  artists={artists}
                  onArtistPress={handleArtistPress}
                  onFollowPress={handleUnfollowArtist}
                />
              </>
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyIcon, { color: secondaryText }]}>
                  🎤
                </Text>
                <Text style={[styles.emptyText, { color: secondaryText }]}>
                  No followed artists
                </Text>
                <Text style={[styles.emptySubtext, { color: secondaryText }]}>
                  Follow artists from Search to see them here
                </Text>
              </View>
            )}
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
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
  },
  tabNav: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 0,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(155, 163, 175, 0.1)',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  tabContent: {
    paddingBottom: 20,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 13,
    fontWeight: '400',
    textAlign: 'center',
    maxWidth: 250,
  },
});
