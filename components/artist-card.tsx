import { Artist } from '@/types';
import React, { memo } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';

const cardBg = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';
const accentColor = '#1DB954';

interface ArtistCardProps {
  artist: Artist;
  onPress: () => void;
  onFollow: () => void;
}

export const ArtistCard: React.FC<ArtistCardProps> = memo(({ artist, onPress, onFollow }) => {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;
  const imageSize = isSmallScreen ? 80 : 100;
  
  return (
    <View style={[styles.card, { backgroundColor: cardBg }]}>
      <TouchableOpacity 
        onPress={onPress} 
        activeOpacity={0.6}
        style={styles.imageContainer}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Image source={{ uri: artist.image }} style={[styles.image, { width: imageSize, height: imageSize }]} />
      </TouchableOpacity>
      <Text style={[styles.name, { color: textColor, fontSize: isSmallScreen ? 12 : 13 }]} numberOfLines={1}>
        {artist.name}
      </Text>
      <TouchableOpacity
        style={[
          styles.followButton,
          {
            backgroundColor: artist.isFollowing ? accentColor : 'transparent',
            borderColor: accentColor,
          },
        ]}
        onPress={onFollow}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text
          style={[
            styles.followText,
            { color: artist.isFollowing ? '#000000' : accentColor, fontSize: isSmallScreen ? 11 : 12 },
          ]}
        >
          {artist.isFollowing ? 'Following' : 'Follow'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

interface ArtistGridProps {
  artists: Artist[];
  onArtistPress: (artist: Artist) => void;
  onFollowPress: (artistId: string) => void;
}

export const ArtistGrid: React.FC<ArtistGridProps> = memo(({
  artists,
  onArtistPress,
  onFollowPress,
}) => {
  return (
    <View style={styles.grid}>
      {artists.map((artist) => (
        <ArtistCard
          key={artist.id}
          artist={artist}
          onPress={() => onArtistPress(artist)}
          onFollow={() => onFollowPress(artist.id)}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  card: {
    width: '48%',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  imageContainer: {
    marginBottom: 12,
  },
  image: {
    borderRadius: 50,
  },
  name: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    maxWidth: '100%',
  },
  followButton: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minWidth: 80,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followText: {
    fontWeight: '700',
  },
});
