import { useAuth } from '@/contexts/auth-context';
import { useTheme } from '@/hooks/use-app-theme';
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

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { colors, theme, setTheme, isDark } = useTheme();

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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Profile
          </Text>
          {!editMode && (
            <TouchableOpacity onPress={() => setEditMode(true)}>
              <Text style={[styles.editButton, { color: colors.tint }]}>
                Edit
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* User Info */}
        <View style={[styles.infoSection, { backgroundColor: colors.card }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Name</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user?.name || 'Not set'}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Email</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user?.email || 'Not set'}
            </Text>
          </View>
        </View>

        {/* Theme Settings Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Theme Settings
          </Text>
          
          <View style={[styles.themeContainer, { backgroundColor: colors.card }]}>
            <View style={styles.themeOptions}>
              {(['light', 'dark', 'auto'] as const).map((themeOption) => (
                <TouchableOpacity
                  key={themeOption}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor: theme === themeOption ? colors.tint : colors.backgroundSecondary,
                      borderColor: theme === themeOption ? colors.tint : colors.border,
                    },
                  ]}
                  onPress={() => setTheme(themeOption)}
                >
                  <Text
                    style={[
                      styles.themeOptionText,
                      {
                        color: theme === themeOption 
                          ? (isDark ? colors.text : '#000000')
                          : colors.text,
                        fontWeight: theme === themeOption ? '700' : '600',
                      },
                    ]}
                  >
                    {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={[styles.currentThemeInfo, { backgroundColor: colors.backgroundSecondary }]}>
              <Text style={[styles.currentThemeLabel, { color: colors.textSecondary }]}>
                Current Theme
              </Text>
              <Text style={[styles.currentThemeValue, { color: colors.text }]}>
                {theme === 'auto' 
                  ? `Auto (${isDark ? 'Dark' : 'Light'})` 
                  : theme.charAt(0).toUpperCase() + theme.slice(1)}
              </Text>
            </View>
          </View>
        </View>

        {/* Favorite Genres Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Favorite Genres
            </Text>
            {editMode && (
              <Text style={[styles.selectedCount, { color: colors.tint }]}>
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
                      ? colors.tint
                      : colors.card,
                  },
                ]}
                onPress={() => editMode && handleGenreToggle(genre)}
                disabled={!editMode}
              >
                <Text
                  style={[
                    styles.genreTagText,
                    {
                      color: selectedGenres.includes(genre) 
                        ? (isDark ? colors.text : '#000000')
                        : colors.text,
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
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Favorite Artists
            </Text>
            {editMode && (
              <Text style={[styles.selectedCount, { color: colors.tint }]}>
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
                      ? colors.tint
                      : colors.card,
                  },
                ]}
                onPress={() => editMode && handleArtistToggle(artist.id)}
                disabled={!editMode}
              >
                <Text
                  style={[
                    styles.artistName,
                    {
                      color: selectedArtists.includes(artist.id) 
                        ? (isDark ? colors.text : '#000000')
                        : colors.text,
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
        <View style={[styles.statsSection, { backgroundColor: colors.card }]}>
          <Text style={[styles.statsTitle, { color: colors.text }]}>
            Your Statistics
          </Text>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.tint }]}>
                {selectedGenres.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                Genres
              </Text>
            </View>
            <View
              style={[
                styles.statDivider,
                { backgroundColor: colors.border },
              ]}
            />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.tint }]}>
                {selectedArtists.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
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
                style={[styles.primaryBtn, { backgroundColor: colors.tint }]}
                onPress={handleSaveChanges}
              >
                <Text style={[styles.primaryBtnText, { color: isDark ? colors.text : '#000000' }]}>
                  Save Changes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.secondaryBtn, { borderColor: colors.textSecondary }]}
                onPress={() => {
                  setEditMode(false);
                  setSelectedGenres(user?.favoriteGenres || []);
                  setSelectedArtists(user?.favoriteArtists || []);
                }}
              >
                <Text style={[styles.secondaryBtnText, { color: colors.textSecondary }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.logoutBtn, { borderColor: colors.error }]}
              onPress={handleLogout}
            >
              <Text style={[styles.logoutBtnText, { color: colors.error }]}>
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
  themeContainer: {
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    gap: 16,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  themeOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
  },
  themeOptionText: {
    fontSize: 13,
  },
  currentThemeInfo: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  currentThemeLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  currentThemeValue: {
    fontSize: 14,
    fontWeight: '700',
  },
});
