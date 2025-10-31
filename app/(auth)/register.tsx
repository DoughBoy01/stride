import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock, User, ArrowLeft, GraduationCap } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { useFormInput } from '@/hooks/useFormInput';
import { useAuthStore } from '@/stores/authStore';

export default function RegisterScreen() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [role, setRole] = useState<'student' | 'parent'>('student');
  
  const nameInput = useFormInput('', (value) => {
    if (!value) return 'Name is required';
    if (value.length < 2) return 'Name is too short';
    return null;
  });
  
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

  const gradeInput = useFormInput('', (value) => {
    if (role === 'student' && !value) return 'Grade is required';
    if (role === 'student') {
      const grade = parseInt(value, 10);
      if (isNaN(grade) || grade < 5 || grade > 12) {
        return 'Grade must be between 5 and 12';
      }
    }
    return null;
  });
  
  const handleRegister = async () => {
    if (nameInput.error || emailInput.error || passwordInput.error || (role === 'student' && gradeInput.error)) {
      return;
    }
    
    try {
      await register({
        name: nameInput.value,
        email: emailInput.value,
        role,
        grade: role === 'student' ? parseInt(gradeInput.value, 10) : 0,
        interests: [],
      }, passwordInput.value);
      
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
            Create Account
          </Text>
          <Text variant="body" color={Colors.text.secondary} style={styles.subtitle}>
            Join Rise & Learn to start your learning journey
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
          
          <View style={styles.roleSelector}>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'student' && styles.activeRoleButton,
              ]}
              onPress={() => setRole('student')}
            >
              <Text
                variant="body"
                weight={role === 'student' ? 'semibold' : 'regular'}
                color={role === 'student' ? Colors.primary[500] : Colors.text.secondary}
              >
                Student
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'parent' && styles.activeRoleButton,
              ]}
              onPress={() => setRole('parent')}
            >
              <Text
                variant="body"
                weight={role === 'parent' ? 'semibold' : 'regular'}
                color={role === 'parent' ? Colors.primary[500] : Colors.text.secondary}
              >
                Parent
              </Text>
            </TouchableOpacity>
          </View>
          
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            leftIcon={<User size={20} color={Colors.gray[500]} />}
            isFullWidth
            value={nameInput.value}
            onChangeText={nameInput.onChange}
            onBlur={nameInput.onBlur}
            error={nameInput.touched ? nameInput.error : null}
            onFocus={clearError}
          />
          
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
          
          {role === 'student' && (
            <Input
              label="Grade"
              placeholder="Enter your grade (5-12)"
              keyboardType="number-pad"
              leftIcon={<GraduationCap size={20} color={Colors.gray[500]} />}
              isFullWidth
              value={gradeInput.value}
              onChangeText={gradeInput.onChange}
              onBlur={gradeInput.onBlur}
              error={gradeInput.touched ? gradeInput.error : null}
              onFocus={clearError}
            />
          )}
          
          <Input
            label="Password"
            placeholder="Create a password"
            isPassword
            leftIcon={<Lock size={20} color={Colors.gray[500]} />}
            isFullWidth
            value={passwordInput.value}
            onChangeText={passwordInput.onChange}
            onBlur={passwordInput.onBlur}
            error={passwordInput.touched ? passwordInput.error : null}
            onFocus={clearError}
            helperText="Must be at least 6 characters long"
          />
          
          <Button
            title="Create Account"
            variant="primary"
            size="lg"
            isFullWidth
            onPress={handleRegister}
            isLoading={isLoading}
            disabled={
              isLoading ||
              !!nameInput.error ||
              !!emailInput.error ||
              !!passwordInput.error ||
              (role === 'student' && !!gradeInput.error) ||
              !nameInput.value ||
              !emailInput.value ||
              !passwordInput.value ||
              (role === 'student' && !gradeInput.value)
            }
            style={styles.button}
          />
          
          <View style={styles.loginContainer}>
            <Text variant="body" color={Colors.text.secondary}>
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text variant="body" color={Colors.primary[500]} weight="semibold" style={styles.loginText}>
                Sign In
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
  roleSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: Colors.gray[100],
    borderRadius: Layout.borderRadius.md,
    padding: 4,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: Layout.borderRadius.sm,
  },
  activeRoleButton: {
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    marginTop: 8,
    marginBottom: 24,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    marginLeft: 4,
  },
});