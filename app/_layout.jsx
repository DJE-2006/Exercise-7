import { auth } from '@/firebase';
import { useRouter, useSegments } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect } from 'react';

// Root layout that handles authentication state
function RootLayoutNav() {
  const router = useRouter();
  const segments = useSegments();
  const inAuthGroup = segments[0] === '(auth)';

  useEffect(() => {
    // Listen to authentication state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Force navigation based on auth state
      if (user) {
        // User is authenticated
        if (inAuthGroup) {
          // User is authenticated but in auth group, redirect to home
          router.replace('/(home)');
        }
      } else {
        // User is not authenticated
        if (!inAuthGroup) {
          // User is not authenticated but not in auth group, redirect to login
          router.replace('/(auth)/login');
        }
      }
    });

    return unsubscribe;
  }, [segments]);

  return null;
}

export default function RootLayout() {
  return <RootLayoutNav />;
}
