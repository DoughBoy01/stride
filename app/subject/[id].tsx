import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, ChartBar as BarChart3, CircleCheck as CheckCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { LessonCard } from '@/components/lesson/LessonCard';
import { useLessonStore } from '@/stores/lessonStore';
import { useAnalyticsStore } from '@/stores/analyticsStore';
import { Subject } from '@/types';

export default function SubjectScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { fetchSubjectById, fetchLessons, lessons } = useLessonStore();
  const { fetchAnalytics, analytics } = useAnalyticsStore();
  
  const [subject, setSubject] = useState<Subject | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const loadSubject = async () => {
      try {
        setLoading(true);
        const subjectData = await fetchSubjectById(id || '');
        
        if (!subjectData) {
          setError('Subject not found');
          return;
        }
        
        setSubject(subjectData);
        await fetchLessons();
        await fetchAnalytics('1'); // Use user ID in a real app
      } catch (err) {
        setError('Failed to load subject');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      loadSubject();
    }
  }, [id, fetchSubjectById, fetchLessons, fetchAnalytics]);
  
  const subjectLessons = lessons.filter(lesson => lesson.subjectId === id);
  
  const upcomingLessons = subjectLessons
    .filter(lesson => lesson.status === 'upcoming')
    .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
  
  const completedLessons = subjectLessons
    .filter(lesson => lesson.status === 'completed')
    .sort((a, b) => new Date(b.completed!).getTime() - new Date(a.completed!).getTime());
  
  const subjectColor = subject?.color || Colors.primary[500];
  const subjectAnalytics = analytics?.subjects[id || ''];
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[subjectColor, 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold" color={Colors.white}>
            {subject?.name || 'Subject'}
          </Text>
          <Text variant="body" color={Colors.white} style={styles.description}>
            {subject?.description || 'Loading...'}
          </Text>
        </LinearGradient>
        
        <View style={styles.content}>
          <View style={styles.progressContainer}>
            <Card variant="elevated" style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <BookOpen size={24} color={subjectColor} />
                <Text variant="subheading" weight="semibold" style={styles.progressTitle}>
                  Your Progress
                </Text>
              </View>
              
              <View style={styles.progressStats}>
                <View style={styles.statItem}>
                  <Text variant="heading2" weight="bold" color={subjectColor}>
                    {subject?.completedLessons || 0}
                  </Text>
                  <Text variant="bodySmall" color={Colors.gray[500]}>
                    Lessons Completed
                  </Text>
                </View>
                
                <View style={styles.statDivider} />
                
                <View style={styles.statItem}>
                  <Text variant="heading2" weight="bold" color={subjectColor}>
                    {subject?.progress || 0}%
                  </Text>
                  <Text variant="bodySmall" color={Colors.gray[500]}>
                    Overall Progress
                  </Text>
                </View>
              </View>
              
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${subject?.progress || 0}%`, backgroundColor: subjectColor },
                    ]}
                  />
                </View>
                <Text variant="caption" color={Colors.gray[500]}>
                  {subject?.completedLessons || 0}/{subject?.totalLessons || 0} Lessons
                </Text>
              </View>
            </Card>
            
            {subjectAnalytics && (
              <Card variant="elevated" style={styles.statsCard}>
                <View style={styles.statsHeader}>
                  <BarChart3 size={24} color={subjectColor} />
                  <Text variant="subheading" weight="semibold" style={styles.statsTitle}>
                    Performance
                  </Text>
                </View>
                
                <View style={styles.statsGrid}>
                  <View style={styles.statGridItem}>
                    <Text variant="heading3" weight="bold" color={subjectColor}>
                      {subjectAnalytics.averageScore}%
                    </Text>
                    <Text variant="caption" color={Colors.gray[500]}>
                      Average Score
                    </Text>
                  </View>
                  
                  <View style={styles.statGridItem}>
                    <Text variant="heading3" weight="bold" color={subjectColor}>
                      {subjectAnalytics.timeSpent}
                    </Text>
                    <Text variant="caption" color={Colors.gray[500]}>
                      Minutes Spent
                    </Text>
                  </View>
                  
                  <View style={styles.statGridItem}>
                    <Text variant="heading3" weight="bold" color={subjectColor}>
                      {subjectAnalytics.quizScores.length}
                    </Text>
                    <Text variant="caption" color={Colors.gray[500]}>
                      Quizzes Taken
                    </Text>
                  </View>
                  
                  <View style={styles.statGridItem}>
                    <Text variant="heading3" weight="bold" color={subjectColor}>
                      {Math.max(...subjectAnalytics.quizScores, 0)}%
                    </Text>
                    <Text variant="caption" color={Colors.gray[500]}>
                      Highest Score
                    </Text>
                  </View>
                </View>
              </Card>
            )}
          </View>
          
          <View style={styles.lessonsContainer}>
            <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
              Upcoming Lessons
            </Text>
            
            {upcomingLessons.length > 0 ? (
              upcomingLessons.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => router.push(`/lesson/${lesson.id}`)}
                />
              ))
            ) : (
              <Card variant="outlined" style={styles.emptyStateCard}>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  No upcoming lessons scheduled.
                </Text>
              </Card>
            )}
            
            <Text variant="subheading" weight="semibold" style={[styles.sectionTitle, styles.completedTitle]}>
              Completed Lessons
            </Text>
            
            {completedLessons.length > 0 ? (
              completedLessons.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onPress={() => router.push(`/lesson/${lesson.id}`)}
                />
              ))
            ) : (
              <Card variant="outlined" style={styles.emptyStateCard}>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  You haven't completed any lessons in this subject yet.
                </Text>
              </Card>
            )}
          </View>
        </View>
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
    paddingBottom: 80,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  description: {
    marginTop: Layout.spacing.sm,
    opacity: 0.9,
  },
  content: {
    marginTop: -50,
    paddingBottom: 20,
  },
  progressContainer: {
    marginHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  progressCard: {
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  progressTitle: {
    marginLeft: Layout.spacing.sm,
  },
  progressStats: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.gray[200],
    marginHorizontal: Layout.spacing.md,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: Layout.borderRadius.full,
    marginRight: Layout.spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Layout.borderRadius.full,
  },
  statsCard: {
    padding: Layout.spacing.md,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  statsTitle: {
    marginLeft: Layout.spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statGridItem: {
    width: '50%',
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.xs,
    alignItems: 'center',
  },
  lessonsContainer: {
    paddingHorizontal: Layout.spacing.lg,
  },
  sectionTitle: {
    marginBottom: Layout.spacing.md,
  },
  completedTitle: {
    marginTop: Layout.spacing.lg,
  },
  emptyStateCard: {
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
});