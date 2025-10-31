import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, Play, Award, Book } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LessonCard } from '@/components/learning/LessonCard';
import { ProgressChart } from '@/components/learning/ProgressChart';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function LearnScreen() {
  const router = useRouter();
  const { 
    getCurrentLessonAndCategory, 
    getNextLessons, 
    getCompletedLessons 
  } = useLessonsStore();
  const { 
    overallProgress, 
    currentCategoryProgress, 
    lessonsCompleted, 
    assessmentsCompleted 
  } = useProgressStore();
  
  const currentLesson = getCurrentLessonAndCategory();
  const nextLessons = getNextLessons(3);
  const recentCompletedLessons = getCompletedLessons(2);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            My Learning
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <Card variant="elevated" style={styles.statCard}>
            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: Colors.primary[50] }]}>
                <Book size={20} color={Colors.primary[500]} />
              </View>
              <Text variant="heading3" weight="bold">
                {lessonsCompleted}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Lessons completed
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: Colors.secondary[50] }]}>
                <Award size={20} color={Colors.secondary[500]} />
              </View>
              <Text variant="heading3" weight="bold">
                {assessmentsCompleted}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Assessments passed
              </Text>
            </View>
          </Card>
        </View>

        <View style={styles.progressContainer}>
          <Card variant="default" style={styles.progressCard}>
            <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
              My Progress
            </Text>
            
            <View style={styles.progressItems}>
              <View style={styles.progressItem}>
                <ProgressChart 
                  progress={overallProgress} 
                  size={70} 
                  strokeWidth={8} 
                  color={Colors.primary[500]} 
                />
                <Text variant="body" weight="medium" style={styles.progressLabel}>
                  Overall
                </Text>
              </View>
              
              {currentLesson && (
                <View style={styles.progressItem}>
                  <ProgressChart 
                    progress={currentCategoryProgress} 
                    size={70} 
                    strokeWidth={8} 
                    color={currentLesson.categoryColor} 
                  />
                  <Text variant="body" weight="medium" style={styles.progressLabel}>
                    {currentLesson.categoryName}
                  </Text>
                </View>
              )}
            </View>
          </Card>
        </View>

        {currentLesson && (
          <View style={styles.currentLessonContainer}>
            <Card variant="elevated" style={styles.currentLessonCard}>
              <LinearGradient
                colors={[currentLesson.categoryColor, currentLesson.categoryColor + '80']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.lessonHeader}
              >
                <View>
                  <Text variant="caption" weight="medium" color={Colors.white} style={styles.categoryLabel}>
                    {currentLesson.categoryName}
                  </Text>
                  <Text variant="subheading" weight="bold" color={Colors.white} style={styles.lessonTitle}>
                    {currentLesson.title}
                  </Text>
                </View>
                <View style={styles.lessonProgress}>
                  <ProgressChart 
                    progress={currentLesson.progress || 0} 
                    size={50} 
                    strokeWidth={5}
                    color={Colors.white}
                    bgColor={currentLesson.categoryColor + '40'}
                  />
                </View>
              </LinearGradient>
              
              <View style={styles.lessonCardBody}>
                <Text variant="body" color={Colors.gray[600]} style={styles.lessonDescription} numberOfLines={2}>
                  {currentLesson.description}
                </Text>
                
                <View style={styles.lessonCardFooter}>
                  <Text variant="caption" color={Colors.gray[500]}>
                    {currentLesson.duration} min • Lesson {currentLesson.lessonNumber}
                  </Text>
                  <Button
                    title="Continue"
                    variant="primary"
                    size="sm"
                    leftIcon={<Play size={16} color={Colors.white} />}
                    onPress={() => router.push(`/lesson/${currentLesson.id}`)}
                  />
                </View>
              </View>
            </Card>
          </View>
        )}

        <View style={styles.nextLessonsContainer}>
          <View style={styles.sectionHeader}>
            <Text variant="subheading" weight="semibold">
              Up Next
            </Text>
            <TouchableOpacity 
              style={styles.viewAllButton} 
              onPress={() => router.push('/explore')}
            >
              <Text variant="caption" weight="medium" color={Colors.primary[500]}>
                View All
              </Text>
              <ChevronRight size={16} color={Colors.primary[500]} />
            </TouchableOpacity>
          </View>

          {nextLessons.map((lesson) => (
            <LessonCard 
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
        </View>

        {recentCompletedLessons.length > 0 && (
          <View style={styles.completedContainer}>
            <View style={styles.sectionHeader}>
              <Text variant="subheading" weight="semibold">
                Recently Completed
              </Text>
              <TouchableOpacity 
                style={styles.viewAllButton} 
                onPress={() => router.push('/library')}
              >
                <Text variant="caption" weight="medium" color={Colors.primary[500]}>
                  View All
                </Text>
                <ChevronRight size={16} color={Colors.primary[500]} />
              </TouchableOpacity>
            </View>

            {recentCompletedLessons.map((lesson) => (
              <LessonCard 
                key={lesson.id}
                lesson={lesson}
                onPress={() => router.push(`/lesson/${lesson.id}`)}
              />
            ))}
          </View>
        )}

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
  statsContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  statCard: {
    flexDirection: 'row',
    padding: Layout.spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.gray[200],
  },
  progressContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  progressCard: {
    padding: Layout.spacing.md,
  },
  sectionTitle: {
    marginBottom: Layout.spacing.md,
  },
  progressItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  progressItem: {
    alignItems: 'center',
  },
  progressLabel: {
    marginTop: 8,
  },
  currentLessonContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  currentLessonCard: {
    overflow: 'hidden',
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Layout.spacing.md,
  },
  categoryLabel: {
    marginBottom: 4,
    opacity: 0.9,
  },
  lessonTitle: {
    width: '90%',
  },
  lessonProgress: {},
  lessonCardBody: {
    padding: Layout.spacing.md,
  },
  lessonDescription: {
    marginBottom: Layout.spacing.md,
  },
  lessonCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextLessonsContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  completedContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    height: 40,
  },
});