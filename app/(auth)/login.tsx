import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock, ArrowLeft } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { useFormInput } from '@/hooks/useFormInput';
import { useAuthStore } from '@/stores/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();
  
  const emailInput = useFormInput('', (value) => {
    if (!value) return 'Email is required';
    if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid';
    return null;
  });
  
  const passwordInput = useFormInput('', (value) => {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Password must be at least 6 characters';
    return null;
  });
  
  const handleLogin = async () => {
    if (emailInput.error || passwordInput.error) return;
    
    try {
      await login(emailInput.value, passwordInput.value);
      router.replace('/(tabs)');
    } catch (err) {
      // Error is handled by the store
    }
  };
  
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text variant="heading1" weight="bold" style={styles.title}>
            Welcome Back
          </Text>
          <Text variant="body" color={Colors.text.secondary} style={styles.subtitle}>
            Sign in to continue your learning journey
          </Text>
        </View>
        
        <View style={styles.form}>
          {error && (
            <View style={styles.errorContainer}>
              <Text variant="body" color={Colors.error[500]}>
                {error}
              </Text>
            </View>
          )}
          
          <Input
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Mail size={20} color={Colors.gray[500]} />}
            isFullWidth
            value={emailInput.value}
            onChangeText={emailInput.onChange}
            onBlur={emailInput.onBlur}
            error={emailInput.touched ? emailInput.error : null}
            onFocus={clearError}
          />
          
          <Input
            label="Password"
            placeholder="Enter your password"
            isPassword
            leftIcon={<Lock size={20} color={Colors.gray[500]} />}
            isFullWidth
            value={passwordInput.value}
            onChangeText={passwordInput.onChange}
            onBlur={passwordInput.onBlur}
            error={passwordInput.touched ? passwordInput.error : null}
            onFocus={clearError}
          />
          
          <TouchableOpacity style={styles.forgotPassword}>
            <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
              Forgot Password?
            </Text>
          </TouchableOpacity>
          
          <Button
            title="Sign In"
            variant="primary"
            size="lg"
            isFullWidth
            onPress={handleLogin}
            isLoading={isLoading}
            disabled={
              isLoading ||
              !!emailInput.error ||
              !!passwordInput.error ||
              !emailInput.value ||
              !passwordInput.value
            }
            style={styles.button}
          />
          
          <View style={styles.signupContainer}>
            <Text variant="body" color={Colors.text.secondary}>
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text variant="body" color={Colors.primary[500]} weight="semibold" style={styles.signupText}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: Layout.spacing.lg,
  },
  header: {
    marginTop: 40,
    marginBottom: 40,
  },
  backButton: {
    marginBottom: 24,
  },
  title: {
    marginBottom: 12,
  },
  subtitle: {
    marginBottom: 8,
  },
  form: {
    marginBottom: 24,
  },
  errorContainer: {
    backgroundColor: Colors.error[50],
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.md,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  button: {
    marginTop: 8,
    marginBottom: 24,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    marginLeft: 4,
  },
});