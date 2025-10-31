import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Bookmark, Download, AlignCenterVertical as Certificate, History, Check } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { LessonCard } from '@/components/learning/LessonCard';
import { CertificateCard } from '@/components/learning/CertificateCard';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function LibraryScreen() {
  const router = useRouter();
  const { getCompletedLessons, getBookmarkedLessons } = useLessonsStore();
  const { certificates } = useProgressStore();
  
  const [activeTab, setActiveTab] = useState('completed');
  
  const completedLessons = getCompletedLessons();
  const bookmarkedLessons = getBookmarkedLessons();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'completed':
        return (
          <>
            {completedLessons.length > 0 ? (
              completedLessons.map((lesson) => (
                <LessonCard 
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => router.push(`/lesson/${lesson.id}`)}
                />
              ))
            ) : (
              <Card variant="outlined" style={styles.emptyStateCard}>
                <Check size={48} color={Colors.gray[400]} style={styles.emptyStateIcon} />
                <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
                  No completed lessons yet
                </Text>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  Start learning to see your completed lessons here!
                </Text>
              </Card>
            )}
          </>
        );
      case 'bookmarked':
        return (
          <>
            {bookmarkedLessons.length > 0 ? (
              bookmarkedLessons.map((lesson) => (
                <LessonCard 
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => router.push(`/lesson/${lesson.id}`)}
                />
              ))
            ) : (
              <Card variant="outlined" style={styles.emptyStateCard}>
                <Bookmark size={48} color={Colors.gray[400]} style={styles.emptyStateIcon} />
                <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
                  No bookmarked lessons yet
                </Text>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  Bookmark your favorite lessons to access them quickly!
                </Text>
              </Card>
            )}
          </>
        );
      case 'downloads':
        return (
          <Card variant="outlined" style={styles.emptyStateCard}>
            <Download size={48} color={Colors.gray[400]} style={styles.emptyStateIcon} />
            <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
              No downloaded lessons
            </Text>
            <Text variant="body" color={Colors.gray[500]} align="center">
              Download lessons to access them offline!
            </Text>
          </Card>
        );
      case 'certificates':
        return (
          <>
            {certificates.length > 0 ? (
              <View style={styles.certificatesGrid}>
                {certificates.map((certificate) => (
                  <View key={certificate.id} style={styles.certificateItem}>
                    <CertificateCard
                      certificate={certificate}
                      onPress={() => router.push(`/certificate/${certificate.id}`)}
                    />
                  </View>
                ))}
              </View>
            ) : (
              <Card variant="outlined" style={styles.emptyStateCard}>
                <Certificate size={48} color={Colors.gray[400]} style={styles.emptyStateIcon} />
                <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
                  No certificates yet
                </Text>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  Complete assessments to earn certificates!
                </Text>
              </Card>
            )}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Library
          </Text>
        </View>

        <View style={styles.tabsContainer}>
          <ScrollView 
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScrollContent}
          >
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'completed' && styles.activeTabButton]}
              onPress={() => setActiveTab('completed')}
            >
              <History size={20} color={activeTab === 'completed' ? Colors.primary[500] : Colors.gray[500]} />
              <Text
                variant="body"
                weight={activeTab === 'completed' ? 'semibold' : 'regular'}
                color={activeTab === 'completed' ? Colors.primary[500] : Colors.gray[700]}
                style={styles.tabButtonText}
              >
                Completed
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'bookmarked' && styles.activeTabButton]}
              onPress={() => setActiveTab('bookmarked')}
            >
              <Bookmark size={20} color={activeTab === 'bookmarked' ? Colors.primary[500] : Colors.gray[500]} />
              <Text
                variant="body"
                weight={activeTab === 'bookmarked' ? 'semibold' : 'regular'}
                color={activeTab === 'bookmarked' ? Colors.primary[500] : Colors.gray[700]}
                style={styles.tabButtonText}
              >
                Bookmarked
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'downloads' && styles.activeTabButton]}
              onPress={() => setActiveTab('downloads')}
            >
              <Download size={20} color={activeTab === 'downloads' ? Colors.primary[500] : Colors.gray[500]} />
              <Text
                variant="body"
                weight={activeTab === 'downloads' ? 'semibold' : 'regular'}
                color={activeTab === 'downloads' ? Colors.primary[500] : Colors.gray[700]}
                style={styles.tabButtonText}
              >
                Downloads
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'certificates' && styles.activeTabButton]}
              onPress={() => setActiveTab('certificates')}
            >
              <Certificate size={20} color={activeTab === 'certificates' ? Colors.primary[500] : Colors.gray[500]} />
              <Text
                variant="body"
                weight={activeTab === 'certificates' ? 'semibold' : 'regular'}
                color={activeTab === 'certificates' ? Colors.primary[500] : Colors.gray[700]}
                style={styles.tabButtonText}
              >
                Certificates
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.contentContainer}>
          {renderTabContent()}
        </View>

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
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.md,
  },
  tabsContainer: {
    marginBottom: Layout.spacing.md,
  },
  tabsScrollContent: {
    paddingHorizontal: Layout.spacing.lg,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 12,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activeTabButton: {
    backgroundColor: Colors.primary[50],
  },
  tabButtonText: {
    marginLeft: 8,
  },
  contentContainer: {
    paddingHorizontal: Layout.spacing.lg,
  },
  emptyStateCard: {
    padding: Layout.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.spacing.lg,
  },
  emptyStateIcon: {
    marginBottom: Layout.spacing.md,
  },
  certificatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  certificateItem: {
    width: '48%',
    marginBottom: Layout.spacing.md,
  },
  footer: {
    height: 40,
  },
});