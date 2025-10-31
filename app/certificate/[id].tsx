import React, { useRef, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Share, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Share2, Download, Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function CertificateScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getLessonById, getCategoryById } = useLessonsStore();
  const { getCertificateById } = useProgressStore();
  
  const [isSharing, setIsSharing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const lesson = getLessonById(id as string);
  const category = lesson ? getCategoryById(lesson.categoryId) : null;
  const certificate = lesson ? getCertificateById(lesson.id) : null;
  
  const viewRef = useRef(null);
  
  if (!lesson || !category || !certificate) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold">
            Certificate not found
          </Text>
        </View>
      </View>
    );
  }
  
  const handleShare = async () => {
    setIsSharing(true);
    try {
      await Share.share({
        message: `I've earned a certificate for completing ${lesson.title} in ${category.name} on MoneyWise! Learn about financial literacy and earn your own certificates.`,
      });
    } catch (error) {
      console.error('Error sharing certificate:', error);
    }
    setIsSharing(false);
  };
  
  const handleDownload = () => {
    // This would need a proper implementation using expo-file-system 
    // to save a generated certificate image
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
    }, 1500);
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold">
            Your Certificate
          </Text>
        </View>
        
        <View style={styles.certificateContainer} ref={viewRef}>
          <LinearGradient
            colors={[category.color, category.color + '40']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.certificateBackground}
          >
            <View style={styles.certificateContent}>
              <View style={styles.certificateHeader}>
                <Text variant="subheading" weight="semibold" color={Colors.white} align="center">
                  CERTIFICATE OF COMPLETION
                </Text>
              </View>
              
              <View style={styles.certificateBody}>
                <Text variant="caption" weight="medium" color={Colors.white} align="center" style={styles.certPresentsText}>
                  THIS CERTIFIES THAT
                </Text>
                
                <Text variant="heading2" weight="bold" color={Colors.white} align="center" style={styles.nameText}>
                  Alex Johnson
                </Text>
                
                <Text variant="body" color={Colors.white} align="center" style={styles.completionText}>
                  has successfully completed the lesson
                </Text>
                
                <Text variant="heading3" weight="bold" color={Colors.white} align="center" style={styles.courseText}>
                  {lesson.title}
                </Text>
                
                <Text variant="body" color={Colors.white} align="center" style={styles.categoryText}>
                  in {category.name}
                </Text>
                
                <View style={styles.scoreContainer}>
                  <View style={styles.scoreCircle}>
                    <Text variant="heading3" weight="bold" color={category.color}>
                      {certificate.score}%
                    </Text>
                  </View>
                </View>
                
                <Text variant="caption" weight="medium" color={Colors.white} align="center" style={styles.dateText}>
                  {formatDate(certificate.dateEarned)}
                </Text>
              </View>
              
              <View style={styles.certificateFooter}>
                <Text variant="caption" weight="medium" color={Colors.white} align="center" style={styles.poweredByText}>
                  MONEYWISE FINANCIAL LITERACY
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>
        
        <View style={styles.actionsContainer}>
          <Button
            title="Share Certificate"
            variant="primary"
            leftIcon={<Share2 size={18} color={Colors.white} />}
            onPress={handleShare}
            isLoading={isSharing}
            style={styles.actionButton}
          />
          
          <Button
            title="Download Certificate"
            variant="outline"
            leftIcon={<Download size={18} color={Colors.primary[500]} />}
            onPress={handleDownload}
            isLoading={isDownloading}
            style={styles.actionButton}
          />
        </View>
        
        <Card variant="elevated" style={styles.achievementCard}>
          <View style={styles.achievementHeader}>
            <Check size={24} color={Colors.accent[500]} />
            <Text variant="subheading" weight="semibold" style={styles.achievementTitle}>
              Achievement Unlocked
            </Text>
          </View>
          
          <Text variant="body" color={Colors.gray[700]} style={styles.achievementDescription}>
            {`You have completed "${lesson.title}" with a score of ${certificate.score}%. Continue learning to unlock more certificates and build your financial knowledge.`}
          </Text>
          
          <Button
            title="Continue Learning"
            variant="primary"
            onPress={() => router.push('/learn')}
            style={styles.continueButton}
          />
        </Card>
        
        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  certificateContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  certificateBackground: {
    borderRadius: Layout.borderRadius.lg,
    overflow: 'hidden',
    padding: Layout.spacing.lg,
  },
  certificateContent: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: Layout.borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
    padding: Layout.spacing.lg,
  },
  certificateHeader: {
    marginBottom: Layout.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
    paddingBottom: Layout.spacing.md,
  },
  certificateBody: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.lg,
  },
  certPresentsText: {
    marginBottom: Layout.spacing.sm,
    letterSpacing: 2,
  },
  nameText: {
    marginBottom: Layout.spacing.md,
  },
  completionText: {
    marginBottom: Layout.spacing.xs,
  },
  courseText: {
    marginBottom: 4,
  },
  categoryText: {
    marginBottom: Layout.spacing.lg,
  },
  scoreContainer: {
    marginBottom: Layout.spacing.md,
  },
  scoreCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateText: {
    letterSpacing: 1,
  },
  certificateFooter: {
    marginTop: Layout.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
    paddingTop: Layout.spacing.md,
  },
  poweredByText: {
    letterSpacing: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  achievementCard: {
    marginHorizontal: Layout.spacing.lg,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  achievementTitle: {
    marginLeft: Layout.spacing.sm,
  },
  achievementDescription: {
    marginBottom: Layout.spacing.md,
  },
  continueButton: {
    alignSelf: 'flex-start',
  },
  footer: {
    height: 40,
  },
});