import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';

// Firebase project credentials
const firebaseConfig = {
  apiKey: 'AIzaSyDE9AjKRewy9OcvpttIDg8So3B658N9VQM',
  authDomain: 'streaming-app-1308b.firebaseapp.com',
  projectId: 'streaming-app-1308b',
  storageBucket: 'streaming-app-1308b.firebasestorage.app',
  messagingSenderId: '575781271601',
  appId: '1:575781271601:web:4a260c1dcd505ee8957d10',
  measurementId: 'G-LJ3HG08PTJ',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence
// This enables users to stay logged in across app sessions
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export default app;
