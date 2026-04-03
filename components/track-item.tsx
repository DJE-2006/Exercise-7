import { Colors } from '@/constants/colors';
import { Track } from '@/types';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { memo, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

interface TrackItemProps {
  track: Track;
  onPlay: () => void;
  onSave: () => void;
  index?: number;
}

export const TrackItem: React.FC<TrackItemProps> = memo(({ track, onPlay, onSave, index = 0 }) => {
  const [isSaved, setIsSaved] = useState(false);
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;
  
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.trackInfo} 
        onPress={onPlay} 
        activeOpacity={0.6}
        hitSlop={{ top: 8, bottom: 8, left: 0, right: 8 }}
      >
        <View style={styles.indexContainer}>
          <Text style={[styles.indexText, { fontSize: isSmallScreen ? 12 : 13 }]}>
            {String(index + 1).padStart(2, '0')}
          </Text>
        </View>
        
        <View style={styles.imageContainer}>
          <Image source={{ uri: track.image || 'https://via.placeholder.com/56' }} style={styles.image} />
          <View style={styles.playIconOverlay}>
            <MaterialCommunityIcons name="play" size={18} color={Colors.text} />
          </View>
        </View>
        
        <View style={styles.info}>
          <Text style={[styles.trackName, { fontSize: isSmallScreen ? 13 : 14 }]} numberOfLines={1}>
            {track.name}
          </Text>
          <Text style={[styles.artistName, { fontSize: isSmallScreen ? 11 : 12 }]} numberOfLines={1}>
            {track.artist?.name}
          </Text>
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={() => {
          setIsSaved(!isSaved);
          onSave();
        }} 
        style={styles.saveButton}
        activeOpacity={0.6}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <MaterialCommunityIcons 
          name={isSaved ? "heart" : "heart-outline"} 
          size={24} 
          color={isSaved ? Colors.rose : Colors.textSub}
        />
      </TouchableOpacity>
    </View>
  );
});

interface TrackListProps {
  tracks: Track[];
  onTrackPlay: (track: Track) => void;
  onTrackSave: (track: Track) => void;
}

export const TrackList: React.FC<TrackListProps> = memo(({ tracks, onTrackPlay, onTrackSave }) => {
  return (
    <FlatList
      data={tracks}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <TrackItem
          track={item}
          onPlay={() => onTrackPlay(item)}
          onSave={() => onTrackSave(item)}
          index={index}
        />
      )}
      scrollEnabled={false}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 56,
    borderRadius: 16,
    marginBottom: 10,
    backgroundColor: Colors.surface2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  trackInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  indexContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  indexText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.accent,
  },
  imageContainer: {
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: Colors.shadowDark,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border3,
  },
  playIconOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  info: {
    flex: 1,
  },
  trackName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    color: Colors.text,
  },
  artistName: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSub,
  },
  saveButton: {
    padding: 12,
    marginLeft: 12,
    borderRadius: 24,
    backgroundColor: Colors.surface3,
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  separator: {
    height: 0,
  },
});
  