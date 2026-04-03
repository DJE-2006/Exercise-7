import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const GENRES = [
  'Hip-Hop', 'Pop', 'Rock', 'R&B', 'Indie', 'Electronic',
  'Classical', 'Jazz', 'Country', 'Reggae', 'K-pop', 'Latin',
];

const SAMPLE_ARTISTS = [
  { id: '1', name: 'The Weeknd' },
  { id: '2', name: 'Drake' },
  { id: '3', name: 'Travis Scott' },
  { id: '4', name: 'Post Malone' },
  { id: '5', name: 'Kendrick Lamar' },
  { id: '6', name: 'Ariana Grande' },
];

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const [editMode, setEditMode] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    user?.favoriteGenres || []
  );
  const [selectedArtists, setSelectedArtists] = useState<string[]>(
    user?.favoriteArtists || []
  );

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleArtistToggle = (artistId: string) => {
    setSelectedArtists((prev) =>
      prev.includes(artistId)
        ? prev.filter((a) => a !== artistId)
        : [...prev, artistId]
    );
  };

  const handleSaveChanges = () => {
    // Save preferences locally
    setEditMode(false);
    Alert.alert('Success', 'Your preferences have been saved!');
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          try {
            await signOut();
            router.replace('/auth/login');
          } catch (error) {
            Alert.alert('Error', 'Failed to logout');
          }
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: textColor }]}>
            Profile
          </Text>
          {!editMode && (
            <TouchableOpacity onPress={() => setEditMode(true)}>
              <Text style={[styles.editButton, { color: accentColor }]}>
                Edit
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* User Info */}
        <View style={[styles.infoSection, { backgroundColor: cardBackground }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: secondaryText }]}>Name</Text>
            <Text style={[styles.infoValue, { color: textColor }]}>
              {user?.name || 'Not set'}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: '#2a2a2a' }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: secondaryText }]}>Email</Text>
            <Text style={[styles.infoValue, { color: textColor }]}>
              {user?.email || 'Not set'}
            </Text>
          </View>
        </View>

        {/* Favorite Genres Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Favorite Genres
            </Text>
            {editMode && (
              <Text style={[styles.selectedCount, { color: accentColor }]}>
                {selectedGenres.length} selected
              </Text>
            )}
          </View>

          <View style={styles.genreGrid}>
            {GENRES.map((genre) => (
              <TouchableOpacity
                key={genre}
                style={[
                  styles.genreTag,
                  {
                    backgroundColor: selectedGenres.includes(genre)
                      ? accentColor
                      : cardBackground,
                  },
                ]}
                onPress={() => editMode && handleGenreToggle(genre)}
                disabled={!editMode}
              >
                <Text
                  style={[
                    styles.genreTagText,
                    {
                      color: selectedGenres.includes(genre) ? '#000000' : textColor,
                    },
                  ]}
                >
                  {genre}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Favorite Artists Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Favorite Artists
            </Text>
            {editMode && (
              <Text style={[styles.selectedCount, { color: accentColor }]}>
                {selectedArtists.length} selected
              </Text>
            )}
          </View>

          <View style={styles.artistsList}>
            {SAMPLE_ARTISTS.map((artist) => (
              <TouchableOpacity
                key={artist.id}
                style={[
                  styles.artistItem,
                  {
                    backgroundColor: selectedArtists.includes(artist.id)
                      ? accentColor
                      : cardBackground,
                  },
                ]}
                onPress={() => editMode && handleArtistToggle(artist.id)}
                disabled={!editMode}
              >
                <Text
                  style={[
                    styles.artistName,
                    {
                      color: selectedArtists.includes(artist.id) ? '#000000' : textColor,
                    },
                  ]}
                >
                  {artist.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Statistics */}
        <View style={[styles.statsSection, { backgroundColor: cardBackground }]}>
          <Text style={[styles.statsTitle, { color: textColor }]}>
            Your Statistics
          </Text>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: accentColor }]}>
                {selectedGenres.length}
              </Text>
              <Text style={[styles.statLabel, { color: secondaryText }]}>
                Genres
              </Text>
            </View>
            <View
              style={[
                styles.statDivider,
                { backgroundColor: '#2a2a2a' },
              ]}
            />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: accentColor }]}>
                {selectedArtists.length}
              </Text>
              <Text style={[styles.statLabel, { color: secondaryText }]}>
                Artists
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsSection}>
          {editMode ? (
            <>
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: accentColor }]}
                onPress={handleSaveChanges}
              >
                <Text style={[styles.primaryBtnText, { color: '#000000' }]}>
                  Save Changes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.secondaryBtn, { borderColor: secondaryText }]}
                onPress={() => {
                  setEditMode(false);
                  setSelectedGenres(user?.favoriteGenres || []);
                  setSelectedArtists(user?.favoriteArtists || []);
                }}
              >
                <Text style={[styles.secondaryBtnText, { color: secondaryText }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.logoutBtn, { borderColor: '#EF4444' }]}
              onPress={handleLogout}
            >
              <Text style={[styles.logoutBtnText, { color: '#EF4444' }]}>
                Logout
              </Text>
            </TouchableOpacity>
          )}
        </View>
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
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
  },
  editButton: {
    fontSize: 16,
    fontWeight: '700',
  },
  infoSection: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 12,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  selectedCount: {
    fontSize: 12,
    fontWeight: '600',
  },
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreTag: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  genreTagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  artistsList: {
    gap: 8,
  },
  artistItem: {
    padding: 16,
    borderRadius: 12,
  },
  artistName: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 12,
    padding: 16,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  buttonsSection: {
    marginHorizontal: 20,
    gap: 12,
  },
  primaryBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    borderWidth: 2,
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  logoutBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    borderWidth: 2,
  },
  logoutBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
