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
    View,
} from 'react-native';

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
}

const accentColor = '#1DB954';
const backgroundColor = '#0a0a0a';
const cardBackground = '#1a1a1a';
const textColor = '#FFFFFF';
const secondaryText = '#9CA3AF';
const inputBg = '#262626';

export default function RegisterScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { control, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');
  const emailValue = watch('email');
  const nameValue = watch('name');
  const confirmPasswordValue = watch('confirmPassword');

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { strength: 'weak', color: secondaryText };
    if (pwd.length < 8) return { strength: 'weak', color: '#EF4444' };
    if (!/[A-Z]/.test(pwd) || !/[0-9]/.test(pwd)) return { strength: 'medium', color: '#F97316' };
    return { strength: 'strong', color: accentColor };
  };

  const onSubmit = async (data: RegisterFormData) => {
    if (!validateEmail(data.email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    if (!validatePassword(data.password)) {
      Alert.alert('Weak Password', 'Password must be at least 8 characters with uppercase, lowercase, and number');
      return;
    }

    if (data.password !== data.confirmPassword) {
      Alert.alert('Passwords Do Not Match', 'Please ensure both passwords are the same');
      return;
    }

    try {
      setLoading(true);
      await signUp(data.email, data.password, data.name);
      router.replace('/auth/onboarding');
    } catch (error) {
      Alert.alert('Registration Failed', error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const passwordStrength = getPasswordStrength(password);
  const allFieldsFilled = nameValue && emailValue && password && confirmPasswordValue && password === confirmPasswordValue;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.headerIcon}>🎵</Text>
        </View>
        <Text style={[styles.title, { color: textColor }]}>Create Account</Text>
        <Text style={[styles.subtitle, { color: secondaryText }]}>
          Join the music discovery revolution
        </Text>
      </View>

      <View style={styles.form}>
        {/* Name Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor }]}>Full Name</Text>
          <Controller
            control={control}
            name="name"
            rules={{
              required: 'Name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
            }}
            render={({ field: { onChange, onBlur, value } }: any) => (
              <>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      color: textColor,
                      borderBottomColor: errors.name ? '#EF4444' : accentColor,
                    },
                  ]}
                  placeholder="John Doe"
                  placeholderTextColor={secondaryText}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  editable={!loading}
                  autoCapitalize="words"
                />
                {errors.name && (
                  <Text style={[styles.errorText, { color: '#EF4444' }]}>
                    {errors.name.message}
                  </Text>
                )}
              </>
            )}
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor }]}>Email Address</Text>
          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required',
              validate: (value: string) => validateEmail(value) || 'Invalid email format',
            }}
            render={({ field: { onChange, onBlur, value } }: any) => (
              <>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: inputBg,
                      color: textColor,
                      borderBottomColor: errors.email ? '#EF4444' : accentColor,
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
          <Text style={[styles.label, { color: textColor }]}>Password</Text>
          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              validate: (value: string) => validatePassword(value) || 'Password must be at least 8 characters with uppercase, lowercase, and number',
            }}
            render={({ field: { onChange, onBlur, value } }: any) => (
              <View style={styles.passwordInputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    styles.passwordInput,
                    {
                      backgroundColor: inputBg,
                      color: textColor,
                      borderBottomColor: errors.password ? '#EF4444' : accentColor,
                    },
                  ]}
                  placeholder="••••••••"
                  placeholderTextColor={secondaryText}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry={!showPassword}
                  editable={!loading}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.revealButton}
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
          {password && (
            <Text style={[styles.strengthText, { color: passwordStrength.color }]}>
              Strength: {passwordStrength.strength}
            </Text>
          )}
        </View>

        {/* Confirm Password Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textColor }]}>Confirm Password</Text>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: 'Please confirm your password',
              validate: (value: string) => value === password || 'Passwords do not match',
            }}
            render={({ field: { onChange, onBlur, value } }: any) => (
              <View style={styles.passwordInputContainer}>
                <TextInput
                  style={[
                    styles.input,
                    styles.passwordInput,
                    {
                      backgroundColor: inputBg,
                      color: textColor,
                      borderBottomColor: errors.confirmPassword ? '#EF4444' : accentColor,
                    },
                  ]}
                  placeholder="••••••••"
                  placeholderTextColor={secondaryText}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry={!showConfirmPassword}
                  editable={!loading}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.revealButton}
                >
                  <Text style={styles.revealButtonText}>
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />
          {errors.confirmPassword && (
            <Text style={[styles.errorText, { color: '#EF4444' }]}>
              {errors.confirmPassword.message}
            </Text>
          )}
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={[
            styles.signupButton,
            {
              backgroundColor: accentColor,
              opacity: (!allFieldsFilled || loading) ? 0.6 : 1,
            },
          ]}
          onPress={handleSubmit(onSubmit)}
          disabled={!allFieldsFilled || loading}
        >
          {loading ? (
            <ActivityIndicator color="#000000" size="small" />
          ) : (
            <Text style={[styles.signupButtonText, { color: '#000000' }]}>Create Account</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Footer - Login Link */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: secondaryText }]}>
          Already have an account?{' '}
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/auth/login')}
          disabled={loading}
        >
          <Text style={[styles.loginLink, { color: accentColor }]}>Sign In</Text>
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
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    height: 48,
    paddingHorizontal: 12,
    fontSize: 14,
    borderBottomWidth: 2,
    fontWeight: '500',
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
    paddingVertical: 12,
    marginBottom: 2,
  },
  revealButtonText: {
    fontSize: 18,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  signupButton: {
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  signupButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: cardBackground,
    paddingTop: 16,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
