import { Track } from '@/types';
import { Audio } from 'expo-av';
import { useEffect, useRef, useState } from 'react';

interface PlayerState {
  isPlaying: boolean;
  currentTrack: Track | null;
  duration: number;
  position: number;
}

export const useAudioPlayer = () => {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTrack: null,
    duration: 0,
    position: 0,
  });

  useEffect(() => {
    const initAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });
      } catch (error) {
      }
    };
    initAudio();
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const onPlaybackStatusUpdate = (status: Record<string, any>) => {
    if (status.isLoaded) {
      setPlayerState((prev) => ({
        ...prev,
        position: status.positionMillis || 0,
        duration: status.durationMillis || 0,
        isPlaying: status.isPlaying,
      }));
    }
  };

  const play = async (track: Track) => {
    try {
      const audioUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }

      const { sound, status } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );

      soundRef.current = sound;
      setPlayerState((prev) => ({
        ...prev,
        isPlaying: true,
        currentTrack: track,
        duration: (status as any).durationMillis || 0,
      }));
    } catch (error) {
    }
  };

  const pause = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.pauseAsync();
        setPlayerState((prev) => ({ ...prev, isPlaying: false }));
      } catch (error) {
      }
    }
  };

  const resume = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.playAsync();
        setPlayerState((prev) => ({ ...prev, isPlaying: true }));
      } catch (error) {
      }
    }
  };

  const stop = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        setPlayerState((prev) => ({
          ...prev,
          isPlaying: false,
          position: 0,
        }));
      } catch (error) {
      }
    }
  };

  const seek = async (position: number) => {
    if (soundRef.current) {
      try {
        await soundRef.current.setPositionAsync(position);
      } catch (error) {
      }
    }
  };

  return {
    ...playerState,
    play,
    pause,
    resume,
    stop,
    seek,
  };
};
