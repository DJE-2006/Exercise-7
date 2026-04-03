import { useAuth } from '@/contexts/auth-context';
import { validateEmail, validatePassword } from '@/utils/validation';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';

interface LoginFormData {
  email: string;
  password: string;
}

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';
const inputBg = '#262626';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 380;
  const horizontalPadding = isSmallScreen ? 16 : 20;
  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, formState: { errors }, watch } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const emailValue = watch('email');
  const passwordValue = watch('password');

  const onSubmit = async (data: LoginFormData) => {
    if (!validateEmail(data.email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    if (!validatePassword(data.password)) {
      Alert.alert('Weak Password', 'Password must be at least 8 characters with uppercase, lowercase, and number');
      return;
    }

    try {
      setLoading(true);
      await signIn(data.email, data.password);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Login Failed', error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
        <View style={styles.iconContainer}>
          <Text style={[styles.headerIcon, { fontSize: isSmallScreen ? 40 : 48 }]}>🎵</Text>
        </View>
        <Text style={[styles.title, { color: textColor, fontSize: isSmallScreen ? 24 : 28 }]}>Welcome Back</Text>
        <Text style={[styles.subtitle, { color: secondaryText, fontSize: isSmallScreen ? 13 : 14 }]}>
          Sign in to continue discovering music
        </Text>
      </View>

      <View style={[styles.form, { paddingHorizontal: horizontalPadding }]}>
        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor, fontSize: isSmallScreen ? 12 : 14 }]}>Email Address</Text>
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              validate: (value: string) => validateEmail(value) || 'Invalid email format',
            }}
            render={({ field: { onChange, onBlur, value } }: { field: { onChange: (value: string) => void; onBlur: () => void; value: string } }) => (
              <>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      color: textColor,
                      borderBottomColor: errors.email ? '#EF4444' : accentColor,
                      fontSize: isSmallScreen ? 13 : 14,
                    },
                  ]}
                  placeholder="your@email.com"
                  placeholderTextColor={secondaryText}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  editable={!loading}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  maxLength={100}
                />
                {errors.email && (
                  <Text style={[styles.errorText, { color: '#EF4444' }]}>
                    {errors.email.message}
                  </Text>
                )}
              </>
            )}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <View style={styles.passwordLabelRow}>
            <Text style={[styles.label, { color: textColor }]}>Password</Text>
          </View>
          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              validate: (value: string) => {
                return validatePassword(value) || 'Password must be at least 8 characters with uppercase, lowercase, and number';
              },
            }}
            render={({ field: { onChange, onBlur, value } }: { field: { onChange: (value: string) => void; onBlur: () => void; value: string } }) => (
              <View style={styles.passwordInputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    styles.passwordInput,
                    {
                      backgroundColor: inputBg,
                      fontSize: isSmallScreen ? 13 : 14,
                    },
                  ]}
                  placeholder="••••••••"
                  placeholderTextColor={secondaryText}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry={!showPassword}
                  editable={!loading}
                  maxLength={50}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.revealButton}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Text style={styles.revealButtonText}>
                    {showPassword ? '🙈' : '👁️'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />
          {errors.password && (
            <Text style={[styles.errorText, { color: '#EF4444' }]}>
              {errors.password.message}
            </Text>
          )}
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[
            styles.loginButton,
            {
              backgroundColor: accentColor,
              opacity: (!emailValue || !passwordValue || loading) ? 0.6 : 1,
              height: isSmallScreen ? 52 : 56,
            },
          ]}
          onPress={handleSubmit(onSubmit)}
          disabled={!emailValue || !passwordValue || loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#000000" size="small" />
          ) : (
            <Text style={[styles.loginButtonText, { color: '#000000', fontSize: isSmallScreen ? 15 : 16 }]}>
              Sign In
            </Text>
          )}
        </TouchableOpacity>

        {/* Forgot Password Link */}
        <TouchableOpacity
          onPress={() => router.push('/auth/forgot-password')}
          disabled={loading}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.forgotLink, { color: accentColor, fontSize: isSmallScreen ? 13 : 14 }]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer - Sign Up Link */}
      <View style={[styles.footer, { paddingHorizontal: horizontalPadding }]}>
        <Text style={[styles.footerText, { color: secondaryText, fontSize: isSmallScreen ? 13 : 14 }]}>
          Don't have an account?{' '}
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/auth/register')}
          disabled={loading}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.signupLink, { color: accentColor, fontSize: isSmallScreen ? 13 : 14 }]}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: backgroundColor,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    marginTop: 32,
    marginBottom: 48,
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
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    minHeight: 52,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    fontWeight: '500',
    borderRadius: 8,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
  },
  revealButton: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 2,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  revealButtonText: {
    fontSize: 18,
  },
  errorText: {
    fontWeight: '600',
    marginTop: 6,
  },
  loginButton: {
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  loginButtonText: {
    fontWeight: '700',
  },
  forgotLink: {
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: cardBackground,
    paddingTop: 16,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  signupLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
