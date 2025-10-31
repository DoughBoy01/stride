import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { AlarmClock as Alarm, Sparkles, BookOpen } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { useAuthStore } from '@/stores/authStore';

export default function WelcomeScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, router]);
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary[500], Colors.secondary[700]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.logoContainer}>
          <Alarm size={48} color={Colors.white} />
        </View>
        <Text variant="display" weight="bold" color={Colors.white} align="center">
          Rise & Learn
        </Text>
        <Text variant="body" color={Colors.white} align="center" style={styles.tagline}>
          Wake up smarter every day
        </Text>
      </LinearGradient>
      
      <View style={styles.content}>
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Alarm size={24} color={Colors.primary[500]} />
            </View>
            <View style={styles.featureText}>
              <Text variant="subheading" weight="semibold">Morning Learning</Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                Start your day with personalized 5-10 minute lessons
              </Text>
            </View>
          </View>
          
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Sparkles size={24} color={Colors.primary[500]} />
            </View>
            <View style={styles.featureText}>
              <Text variant="subheading" weight="semibold">AI-Powered</Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                Adaptive content that grows with you
              </Text>
            </View>
          </View>
          
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <BookOpen size={24} color={Colors.primary[500]} />
            </View>
            <View style={styles.featureText}>
              <Text variant="subheading" weight="semibold">Multiple Subjects</Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                Math, science, language arts, and social studies
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.buttonsContainer}>
          <Button
            title="Sign In"
            variant="primary"
            size="lg"
            isFullWidth
            onPress={() => router.push('/login')}
            style={styles.button}
          />
          <Button
            title="Create Account"
            variant="outline"
            size="lg"
            isFullWidth
            onPress={() => router.push('/register')}
            style={styles.button}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  tagline: {
    marginTop: 8,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  featuresContainer: {
    marginTop: 24,
    marginBottom: 40,
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  buttonsContainer: {
    marginTop: 'auto',
  },
  button: {
    marginBottom: 16,
  },
});