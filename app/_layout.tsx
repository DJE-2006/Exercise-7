import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-reanimated';

import { AuthProvider, useAuth } from '@/contexts/auth-context';
import { PlayerProvider } from '@/contexts/player-context';
import { ThemeProvider as AppThemeProvider, useTheme } from '@/contexts/theme-context';

function RootLayoutNav() {
  const { effectiveTheme } = useTheme();
  const { isLoading, user } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <ThemeProvider value={effectiveTheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="auth" options={{ headerShown: false }} />
        )}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <PlayerProvider>
          <RootLayoutNav />
        </PlayerProvider>
      </AuthProvider>
    </AppThemeProvider>
  );
}

