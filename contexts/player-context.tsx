import { useAudioPlayer } from '@/hooks/use-audio-player';
import { Track } from '@/types';
import React, { createContext, ReactNode, useContext } from 'react';

interface PlayerContextType {
  isPlaying: boolean;
  currentTrack: Track | null;
  duration: number;
  position: number;
  play: (track: Track) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  stop: () => Promise<void>;
  seek: (position: number) => Promise<void>;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const player = useAudioPlayer();

  return (
    <PlayerContext.Provider value={player}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
