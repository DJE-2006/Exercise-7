import { usePlayer } from '@/contexts/player-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const accentColor = '#1DB954';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';

export const MusicPlayer: React.FC = () => {
  const { isPlaying, currentTrack, position, duration, pause, resume, stop } = usePlayer();

  if (!currentTrack) {
    return null;
  }

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (position / duration) * 100 : 0;

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pause();
    } else {
      await resume();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: cardBackground }]}>
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {
              backgroundColor: accentColor,
              width: `${progressPercent}%`,
            },
          ]}
        />
      </View>

      {/* Player Content */}
      <View style={styles.content}>
        {/* Track Info */}
        <View style={styles.trackInfo}>
          <Image
            source={{ uri: currentTrack.image }}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={[styles.trackName, { color: textColor }]} numberOfLines={1}>
              {currentTrack.name}
            </Text>
            <Text style={[styles.artistName, { color: secondaryText }]} numberOfLines={1}>
              {currentTrack.artist?.name}
            </Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            onPress={stop}
            style={styles.controlButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialCommunityIcons
              name="stop"
              size={24}
              color={secondaryText}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePlayPause}
            style={[styles.controlButton, styles.playButton]}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialCommunityIcons
              name={isPlaying ? 'pause' : 'play'}
              size={28}
              color={textColor}
            />
          </TouchableOpacity>

          <Text style={[styles.timer, { color: secondaryText }]}>
            {formatTime(position)} / {formatTime(duration)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  progressBarContainer: {
    height: 2,
    backgroundColor: '#2A2A2A',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trackInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  trackName: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  artistName: {
    fontSize: 10,
    fontWeight: '400',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  controlButton: {
    padding: 8,
  },
  playButton: {
    backgroundColor: accentColor,
    borderRadius: 20,
    padding: 10,
  },
  timer: {
    fontSize: 10,
    fontWeight: '500',
    minWidth: 50,
  },
});
