import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Award } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Certificate } from '@/types';

interface CertificateCardProps {
  certificate: Certificate;
  onPress?: () => void;
}

export function CertificateCard({ certificate, onPress }: CertificateCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Card variant="elevated" style={styles.card}>
        <LinearGradient
          colors={[certificate.categoryColor, certificate.categoryColor + '60']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientBackground}
        >
          <View style={styles.iconContainer}>
            <Award size={24} color={Colors.white} />
          </View>
          
          <Text variant="caption" weight="semibold" color={Colors.white} align="center" style={styles.certificateLabel}>
            CERTIFICATE
          </Text>
          
          <Text variant="bodySmall" weight="semibold" color={Colors.white} align="center" style={styles.lessonTitle} numberOfLines={2}>
            {certificate.lessonTitle}
          </Text>
          
          <View style={styles.scoreContainer}>
            <View style={styles.scoreCircle}>
              <Text variant="caption" weight="bold" color={certificate.categoryColor}>
                {certificate.score}%
              </Text>
            </View>
          </View>
          
          <Text variant="caption" color={Colors.white} align="center" style={styles.dateText}>
            {formatDate(certificate.dateEarned)}
          </Text>
        </LinearGradient>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    height: 180,
  },
  gradientBackground: {
    width: '100%',
    height: '100%',
    padding: Layout.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: Layout.spacing.xs,
  },
  certificateLabel: {
    letterSpacing: 1,
    marginBottom: 4,
  },
  lessonTitle: {
    marginBottom: Layout.spacing.sm,
  },
  scoreContainer: {
    marginBottom: Layout.spacing.xs,
  },
  scoreCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateText: {
    opacity: 0.8,
  },
});