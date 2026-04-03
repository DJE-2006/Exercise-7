import { Playlist } from '@/types';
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

interface PlaylistCardProps {
  playlist: Playlist;
  onPress: () => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = memo(({ playlist, onPress }) => {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;
  const imageHeight = isSmallScreen ? 160 : 200;
  
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardBg, marginHorizontal: isSmallScreen ? 12 : 20 }]}
      onPress={onPress}
      activeOpacity={0.75}
      hitSlop={{ top: 8, bottom: 8, left: 0, right: 0 }}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: playlist.image }} style={[styles.image, { height: imageHeight }]} />
        <View style={[styles.overlay, { backgroundColor: 'rgba(0, 0, 0, 0.4)' }]} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor, fontSize: isSmallScreen ? 13 : 15 }]} numberOfLines={2}>
          {playlist.name}
        </Text>
        <Text style={[styles.description, { color: secondaryText, fontSize: isSmallScreen ? 11 : 12 }]} numberOfLines={1}>
          {playlist.tracks.length} tracks
        </Text>
      </View>
    </TouchableOpacity>
  );
});

interface PlaylistGridProps {
  playlists: Playlist[];
  onPlaylistPress: (playlist: Playlist) => void;
}

export const PlaylistGrid: React.FC<PlaylistGridProps> = memo(({ playlists, onPlaylistPress }) => {
  return (
    <View>
      {playlists.map((playlist) => (
        <PlaylistCard
          key={playlist.id}
          playlist={playlist}
          onPress={() => onPlaylistPress(playlist)}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    padding: 14,
  },
  title: {
    fontWeight: '700',
    marginBottom: 6,
  },
  description: {
    fontSize: 12,
    fontWeight: '500',
  },
});
