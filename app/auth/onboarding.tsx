import { useAuth } from '@/contexts/auth-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';
const inputBg = '#262626';

const ARTISTS = [
  { id: '1', name: 'The Weeknd', genre: 'R&B' },
  { id: '2', name: 'Dua Lipa', genre: 'Pop' },
  { id: '3', name: 'FKA twigs', genre: 'Electronic' },
  { id: '4', name: 'SZA', genre: 'R&B' },
  { id: '5', name: 'Travis Scott', genre: 'Hip-Hop' },
  { id: '6', name: 'Billie Eilish', genre: 'Indie' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { updateProfile } = useAuth();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [selectedArtists, setSelectedArtists] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleArtist = (artistId: string) => {
    if (selectedArtists.includes(artistId)) {
      setSelectedArtists(selectedArtists.filter((id) => id !== artistId));
    } else {
      setSelectedArtists([...selectedArtists, artistId]);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled) {
        setProfilePhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleSubmit = async () => {
    if (!firstName.trim() || firstName.length < 2) {
      Alert.alert('Invalid First Name', 'Please enter a valid first name');
      return;
    }

    if (!lastName.trim() || lastName.length < 2) {
      Alert.alert('Invalid Last Name', 'Please enter a valid last name');
      return;
    }

    if (selectedArtists.length === 0) {
      Alert.alert('Select Artists', 'Please select at least one favorite artist');
      return;
    }

    try {
      setLoading(true);
      const selectedArtistNames = ARTISTS.filter(a => selectedArtists.includes(a.id)).map(a => a.name);
      
      await updateProfile({
        name: `${firstName} ${lastName}`,
        ...(profilePhoto && { profilePhoto }),
        favoriteArtists: selectedArtistNames,
      });

      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: isSmallScreen ? 16 : 20 }]}>
        <Text style={[styles.title, { color: textColor, fontSize: isSmallScreen ? 24 : 28 }]}>
          Complete Your Profile
        </Text>
        <Text style={[styles.subtitle, { color: secondaryText, fontSize: isSmallScreen ? 12 : 14 }]}>
          Help us personalize your music experience
        </Text>
      </View>

      {/* Form */}
      <View style={[styles.form, { paddingHorizontal: isSmallScreen ? 16 : 20 }]}>
        {/* Profile Photo */}
        <View style={styles.photoSection}>
          <Text style={[styles.label, { color: textColor, fontSize: isSmallScreen ? 12 : 14 }]}>
            Profile Photo
          </Text>
          <TouchableOpacity
            style={[styles.photoButton, { backgroundColor: cardBackground, borderColor: accentColor }]}
            onPress={pickImage}
          >
            {profilePhoto ? (
              <Image source={{ uri: profilePhoto }} style={styles.photo} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <MaterialCommunityIcons name="camera-plus" size={40} color={accentColor} />
                <Text style={[styles.photoText, { color: secondaryText }]}>Add Photo</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* First Name Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor, fontSize: isSmallScreen ? 12 : 14 }]}>First Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor, fontSize: isSmallScreen ? 13 : 14 }]}
            placeholder="John"
            placeholderTextColor={secondaryText}
            onChangeText={setFirstName}
            value={firstName}
            editable={!loading}
            maxLength={50}
          />
        </View>

        {/* Last Name Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor, fontSize: isSmallScreen ? 12 : 14 }]}>Last Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor, fontSize: isSmallScreen ? 13 : 14 }]}
            placeholder="Doe"
            placeholderTextColor={secondaryText}
            onChangeText={setLastName}
            value={lastName}
            editable={!loading}
            maxLength={50}
          />
        </View>

        {/* Artist Selection */}
        <View style={styles.selectionGroup}>
          <Text style={[styles.sectionTitle, { color: textColor, fontSize: isSmallScreen ? 14 : 16 }]}>
            Your Favorite Artists
          </Text>
          <Text style={[styles.sectionSubtitle, { color: secondaryText, fontSize: isSmallScreen ? 11 : 12 }]}>
            Select at least one
          </Text>
          <View style={styles.artistsContainer}>
            {ARTISTS.map((artist) => (
              <TouchableOpacity
                key={artist.id}
                style={[
                  styles.artistCard,
                  {
                    backgroundColor: selectedArtists.includes(artist.id) ? accentColor : cardBackground,
                    borderColor: selectedArtists.includes(artist.id) ? accentColor : '#333',
                    borderWidth: 2,
                  },
                ]}
                onPress={() => toggleArtist(artist.id)}
                disabled={loading}
              >
                <View style={styles.artistImageWrapper}>
                  <Text style={[styles.artistInitial, { fontSize: isSmallScreen ? 20 : 24 }]}>
                    {artist.name[0]}
                  </Text>
                </View>
                <Text style={[styles.artistName, { color: textColor, fontSize: isSmallScreen ? 12 : 13 }]}>
                  {artist.name}
                </Text>
                <Text style={[styles.artistGenre, { color: selectedArtists.includes(artist.id) ? '#000000' : secondaryText, fontSize: isSmallScreen ? 10 : 11 }]}>
                  {artist.genre}
                </Text>
                {selectedArtists.includes(artist.id) && (
                  <View style={styles.checkmark}>
                    <MaterialCommunityIcons name="check" size={16} color="#000000" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            {
              backgroundColor: accentColor,
              opacity: (firstName && lastName && selectedArtists.length > 0 && !loading) ? 1 : 0.6,
            },
          ]}
          onPress={handleSubmit}
          disabled={!firstName || !lastName || selectedArtists.length === 0 || loading}
        >
          {loading ? (
            <ActivityIndicator color="#000000" size="small" />
          ) : (
            <Text style={[styles.continueButtonText, { fontSize: isSmallScreen ? 14 : 16 }]}>
              Discover Music
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: backgroundColor,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    color: textColor,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: secondaryText,
    lineHeight: 20,
  },
  form: {
    marginBottom: 20,
  },
  photoSection: {
    marginBottom: 24,
  },
  photoButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderStyle: 'dashed',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  photoText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: textColor,
  },
  input: {
    minHeight: 52,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: accentColor,
    fontWeight: '500',
    borderRadius: 8,
  },
  selectionGroup: {
    marginTop: 28,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    color: textColor,
  },
  sectionSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: secondaryText,
    marginBottom: 16,
  },
  artistsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  artistCard: {
    width: '31%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  artistImageWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  artistInitial: {
    fontSize: 24,
    fontWeight: '700',
    color: textColor,
  },
  artistName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
    textAlign: 'center',
  },
  artistGenre: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: accentColor,
  },
  continueButton: {
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
});
