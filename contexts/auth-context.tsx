import { AuthContextType, User } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useReducer } from 'react';

// Mock API calls - replace with actual API integration
const mockAuthAPI = {
  register: async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (!email || !password) throw new Error('Invalid credentials');
    return {
      id: Date.now().toString(),
      email,
      name: '',
      favoriteGenres: [],
      favoriteArtists: [],
    };
  },
  login: async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (!email || !password) throw new Error('Invalid credentials');
    return {
      id: Date.now().toString(),
      email,
      name: 'User',
      favoriteGenres: [],
      favoriteArtists: [],
    };
  },
};

type AuthState = {
  isLoading: boolean;
  isSignout: boolean;
  user: User | null;
};

type AuthAction =
  | { type: 'RESTORE_TOKEN'; payload: User | null }
  | { type: 'SIGN_IN'; payload: User }
  | { type: 'SIGN_UP'; payload: User }
  | { type: 'SIGN_OUT' }
  | { type: 'UPDATE_PROFILE'; payload: Partial<User> };

const initialState: AuthState = {
  isLoading: true,
  isSignout: false,
  user: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        user: action.payload,
        isLoading: false,
      };
    case 'SIGN_IN':
    case 'SIGN_UP':
      return {
        ...state,
        isSignout: false,
        user: action.payload,
        isLoading: false,
      };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignout: true,
        user: null,
        isLoading: false,
      };
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        if (userJson) {
          dispatch({ type: 'RESTORE_TOKEN', payload: JSON.parse(userJson) });
        } else {
          dispatch({ type: 'RESTORE_TOKEN', payload: null });
        }
      } catch (e) {
        dispatch({ type: 'RESTORE_TOKEN', payload: null });
      }
    };

    bootstrapAsync();
  }, []);

  const authContext: AuthContextType = {
    user: state.user,
    isLoading: state.isLoading,
    isSignout: state.isSignout,
    signUp: async (email: string, password: string, name: string) => {
      try {
        const user = await mockAuthAPI.register(email, password);
        const newUser = { ...user, name };
        await AsyncStorage.setItem('user', JSON.stringify(newUser));
        dispatch({ type: 'SIGN_UP', payload: newUser });
      } catch (error) {
        throw error;
      }
    },
    signIn: async (email: string, password: string) => {
      try {
        const user = await mockAuthAPI.login(email, password);
        await AsyncStorage.setItem('user', JSON.stringify(user));
        dispatch({ type: 'SIGN_IN', payload: user });
      } catch (error) {
        throw error;
      }
    },
    signOut: async () => {
      try {
        await AsyncStorage.removeItem('user');
        dispatch({ type: 'SIGN_OUT' });
      } catch (error) {
        throw error;
      }
    },
    updateProfile: async (profile: Partial<User>) => {
      if (state.user) {
        const updatedUser = { ...state.user, ...profile };
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        dispatch({ type: 'UPDATE_PROFILE', payload: profile });
      }
    },
  };

  return <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
