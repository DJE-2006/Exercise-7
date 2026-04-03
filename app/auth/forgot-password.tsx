import { Colors } from '@/constants/colors';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setSubmitted(true);
    Alert.alert('Email Sent', 'Check your email for password reset instructions', [
      {
        text: 'Back to Login',
        onPress: () => router.push('/auth/login'),
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: Colors.bg }]}
      contentContainerStyle={styles.contentContainer}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/auth/login')}
      >
        <Text style={[styles.backText, { color: Colors.accent }]}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.headerIcon}>🔑</Text>
        </View>
        <Text style={[styles.title, { color: Colors.text }]}>Reset Password</Text>
        <Text style={[styles.subtitle, { color: Colors.textSub }]}>
          {submitted
            ? 'Check your email for reset instructions'
            : 'Enter your email address and we\'ll send you a link to reset your password'}
        </Text>
      </View>

      {!submitted ? (
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: Colors.text }]}>Email Address</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: Colors.surface2,
                  color: Colors.text,
                  borderColor: Colors.border2,
                },
              ]}
              placeholder="your@email.com"
              placeholderTextColor={Colors.muted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity
            style={[styles.submitButton, { backgroundColor: Colors.accent }]}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Send Reset Link</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/auth/login')}>
            <Text style={[styles.loginLink, { color: Colors.accent }]}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.successContainer}>
          <Text style={[styles.successIcon, { color: Colors.accent }]}>✓</Text>
          <Text style={[styles.successTitle, { color: Colors.text }]}>Email Sent!</Text>
          <Text style={[styles.successSubtitle, { color: Colors.textSub }]}>
            Check your inbox for password reset instructions
          </Text>
          <TouchableOpacity
            style={[styles.backButton, { marginTop: 24, backgroundColor: Colors.accent }]}
            onPress={() => router.push('/auth/login')}
          >
            <Text style={styles.submitButtonText}>Return to Login</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 32,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 16,
  },
  headerIcon: {
    fontSize: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 16,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 48,
    paddingHorizontal: 16,
    fontSize: 14,
    borderWidth: 1,
    borderRadius: 12,
    fontWeight: '500',
  },
  submitButton: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 12,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  successIcon: {
    fontSize: 64,
    fontWeight: '700',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
