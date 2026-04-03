import { MusicPlayer } from '@/components/music-player';
import { Tabs } from 'expo-router';
import React from 'react';
import { useWindowDimensions, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function TabLayout() {
  const accentColor = '#1DB954'; // Spotify green
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: accentColor,
          tabBarInactiveTintColor: '#6B7280',
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarStyle: {
            backgroundColor: '#0F0F0F',
            borderTopColor: '#1F1F1F',
            borderTopWidth: 1,
            paddingBottom: 10,
            paddingTop: 10,
            height: 66,
          },
          tabBarLabelStyle: {
            fontSize: isSmallScreen ? 10 : 11,
            fontWeight: '600',
            marginTop: 8,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <IconSymbol size={26} name="house.fill" color={color} />,
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => <IconSymbol size={26} name="magnifyingglass" color={color} />,
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            title: 'Library',
            tabBarIcon: ({ color }) => <IconSymbol size={26} name="music.note.list" color={color} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => <IconSymbol size={26} name="person.fill" color={color} />,
          }}
        />
      </Tabs>
      <MusicPlayer />
    </View>
  );
}
