import { auth } from '@/firebase';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HomeScreen() {
  const [user, setUser] = useState(null);
  const [provider, setProvider] = useState('email');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Get current user and their provider
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);

      // Determine which provider was used
      const providerIds = currentUser.providerData.map((p) => p.providerId);
      if (providerIds.includes('google.com')) {
        setProvider('Google');
      } else if (providerIds.includes('password')) {
        setProvider('Email');
      }
    }
  }, []);

  // Handle sign out
  const handleSignOut = async () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Sign Out',
        onPress: async () => {
          setLoading(true);
          try {
            await signOut(auth);
            // Navigation is handled by the root layout's onAuthStateChanged listener
          } catch (error) {
            Alert.alert('Error', 'Failed to sign out. Please try again.');
          } finally {
            setLoading(false);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  // Get user's avatar initial
  const getAvatarInitial = () => {
    if (user?.displayName) {
      return user.displayName.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff6b6b" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
        </View>

        {/* User Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getAvatarInitial()}</Text>
            </View>
          </View>

          {/* User Info */}
          <View style={styles.userInfoContainer}>
            <Text style={styles.displayName}>{user.displayName || 'User'}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>

          {/* Provider Badge */}
          <View style={[styles.providerBadge, provider === 'Google' && styles.googleBadge]}>
            <Text style={styles.providerBadgeText}>{provider}</Text>
          </View>
        </View>

        {/* Account Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Details</Text>

          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account Created:</Text>
              <Text style={styles.detailValue}>
                {user.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : 'N/A'}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Last Sign In:</Text>
              <Text style={styles.detailValue}>
                {user.metadata?.lastSignInTime
                  ? new Date(user.metadata.lastSignInTime).toLocaleDateString()
                  : 'N/A'}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Email Verified:</Text>
              <Text style={[styles.detailValue, user.emailVerified && styles.verified]}>
                {user.emailVerified ? '✓ Yes' : 'Not verified'}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>User ID:</Text>
              <Text style={styles.detailValueMonospace}>{user.uid.substring(0, 16)}...</Text>
            </View>
          </View>
        </View>

        {/* Provider Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sign In Method</Text>

          <View style={styles.providerCard}>
            <Text style={styles.providerTitle}>
              {provider === 'Google' ? '🔗 Google' : '🔐 Email & Password'}
            </Text>
            <Text style={styles.providerDescription}>
              {provider === 'Google'
                ? 'You are authenticated via your Google account'
                : 'You are authenticated with your email address and password'}
            </Text>
          </View>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={[styles.signOutButton, loading && styles.buttonDisabled]}
          onPress={handleSignOut}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#1a1a1a" size="small" />
          ) : (
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          )}
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>SoundScape v1.0</Text>
          <Text style={styles.footerSubtext}>Music Discovery & Streaming</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 32,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
  },
  profileCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    borderColor: '#ff6b6b',
    borderWidth: 2,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ff6b6b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
  },
  userInfoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  displayName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#999',
  },
  providerBadge: {
    backgroundColor: '#333',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  googleBadge: {
    backgroundColor: '#4285F4',
  },
  providerBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  detailCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderColor: '#333',
    borderWidth: 1,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#fff',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  detailValueMonospace: {
    fontSize: 11,
    fontWeight: '500',
    color: '#999',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  verified: {
    color: '#51cf66',
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
  },
  providerCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderColor: '#333',
    borderWidth: 1,
  },
  providerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  providerDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#999',
    lineHeight: 20,
  },
  signOutButton: {
    backgroundColor: '#ff6b6b',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 24,
  },
  signOutButtonText: {
    color: '#1a1a1a',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#666',
  },
});
