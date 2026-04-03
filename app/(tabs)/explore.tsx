import { ArtistGrid } from '@/components/artist-card';
import { TrackList } from '@/components/track-item';
import { useAuth } from '@/contexts/auth-context';
import { Artist, Track } from '@/types';
import { musicAPI } from '@/utils/music-data';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const inputBackground = '#2a2a2a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';

export default function ExploreScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{
    tracks: Track[];
    artists: Artist[];
  }>({ tracks: [], artists: [] });
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults({ tracks: [], artists: [] });
      return;
    }

    try {
      setLoading(true);
      const [tracks, artists] = await Promise.all([
        musicAPI.searchTracks(query),
        musicAPI.searchArtists(query),
      ]);
      setSearchResults({ tracks, artists });
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleTrackPress = (track: Track) => {};

  const handleTrackSave = (track: Track) => {};

  const handleArtistPress = (artist: Artist) => {};

  const handleFollowArtist = (artistId: string) => {};

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* Search Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Search</Text>
      </View>

      {/* Search Input */}
      <View style={[styles.searchInputContainer, { backgroundColor: inputBackground }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: textColor }]}
          placeholder="Artists, songs, playlists..."
          placeholderTextColor={secondaryText}
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchQuery('');
              setSearchResults({ tracks: [], artists: [] });
            }}
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Results */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={accentColor} />
          </View>
        )}

        {!loading && searchQuery.length > 0 && searchResults.artists.length === 0 && searchResults.tracks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyIcon, { color: secondaryText }]}>🔍</Text>
            <Text style={[styles.emptyText, { color: secondaryText }]}>
              No results found
            </Text>
            <Text style={[styles.emptySubtext, { color: secondaryText }]}>
              Try searching for a different artist, song, or playlist
            </Text>
          </View>
        )}

        {/* Artists Section */}
        {searchResults.artists.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: textColor }]}>
                Artists ({searchResults.artists.length})
              </Text>
            </View>
            <ArtistGrid
              artists={searchResults.artists}
              onArtistPress={handleArtistPress}
              onFollowPress={handleFollowArtist}
            />
          </View>
        )}

        {/* Tracks Section */}
        {searchResults.tracks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: textColor }]}>
                Tracks ({searchResults.tracks.length})
              </Text>
            </View>
            <TrackList
              tracks={searchResults.tracks}
              onTrackPlay={handleTrackPress}
              onTrackSave={handleTrackSave}
            />
          </View>
        )}

        {/* No Query - Show Suggested Searches */}
        {searchQuery.length === 0 && (
          <View style={styles.suggestedContainer}>
            <Text style={[styles.suggestedTitle, { color: textColor }]}>
              Browse All
            </Text>
            <View style={styles.categoryGrid}>
              {['Pop', 'Hip-Hop', 'Rock', 'R&B', 'Electronic', 'Indie'].map(
                (category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryCard,
                      { backgroundColor: cardBackground },
                    ]}
                    onPress={() => handleSearch(category)}
                  >
                    <Text style={[styles.categoryText, { color: textColor }]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>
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
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 16,
    borderRadius: 24,
    height: 48,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  clearButton: {
    paddingHorizontal: 8,
  },
  clearButtonText: {
    fontSize: 20,
    color: '#9CA3AF',
  },
  scroll: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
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
    maxWidth: 280,
  },
  suggestedContainer: {
    paddingVertical: 20,
  },
  suggestedTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
