import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Clock, ChartBar as BarChart, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { LessonCard } from '@/components/learning/LessonCard';
import { ProgressChart } from '@/components/learning/ProgressChart';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getCategoryById, getLessonsByCategory } = useLessonsStore();
  const { getCategoryProgress, getCategoryCompletedCount } = useProgressStore();
  
  const [activeFilter, setActiveFilter] = useState<'all' | 'completed' | 'inProgress'>('all');
  
  const category = getCategoryById(id as string);
  const lessons = getLessonsByCategory(id as string);
  const progress = getCategoryProgress(id as string);
  const completedCount = getCategoryCompletedCount(id as string);
  
  if (!category) {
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
            Category not found
          </Text>
        </View>
      </View>
    );
  }
  
  const filteredLessons = lessons.filter(lesson => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'completed') return lesson.completed;
    if (activeFilter === 'inProgress') return !lesson.completed && lesson.progress > 0;
    return true;
  });

  const totalLessonsTime = lessons.reduce((total, lesson) => total + lesson.duration, 0);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[category.color, category.color + '80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold" color={Colors.white}>
            {category.name}
          </Text>
          <Text variant="body" color={Colors.white} style={styles.description}>
            {category.description}
          </Text>
        </LinearGradient>

        <View style={styles.statsContainer}>
          <Card variant="elevated" style={styles.statsCard}>
            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: category.color + '20' }]}>
                <BookOpen size={20} color={category.color} />
              </View>
              <Text variant="heading3" weight="bold">
                {lessons.length}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Total lessons
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: category.color + '20' }]}>
                <Clock size={20} color={category.color} />
              </View>
              <Text variant="heading3" weight="bold">
                {totalLessonsTime}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Minutes
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={[styles.statIconContainer, { backgroundColor: category.color + '20' }]}>
                <BarChart size={20} color={category.color} />
              </View>
              <Text variant="heading3" weight="bold">
                {completedCount}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Completed
              </Text>
            </View>
          </Card>
        </View>

        <View style={styles.progressContainer}>
          <Card variant="default" style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text variant="subheading" weight="semibold">
                Your Progress
              </Text>
              <ProgressChart 
                progress={progress} 
                size={60} 
                strokeWidth={6} 
                color={category.color} 
              />
            </View>
            <View style={styles.progressBarContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: category.color }]} />
              </View>
              <Text variant="caption" color={Colors.gray[500]}>
                {progress}% complete
              </Text>
            </View>
          </Card>
        </View>

        <View style={styles.lessonsContainer}>
          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'all' && styles.activeFilterButton]}
              onPress={() => setActiveFilter('all')}
            >
              <Text
                variant="bodySmall"
                weight={activeFilter === 'all' ? 'semibold' : 'regular'}
                color={activeFilter === 'all' ? category.color : Colors.gray[700]}
              >
                All
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'inProgress' && styles.activeFilterButton]}
              onPress={() => setActiveFilter('inProgress')}
            >
              <Text
                variant="bodySmall"
                weight={activeFilter === 'inProgress' ? 'semibold' : 'regular'}
                color={activeFilter === 'inProgress' ? category.color : Colors.gray[700]}
              >
                In Progress
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'completed' && styles.activeFilterButton]}
              onPress={() => setActiveFilter('completed')}
            >
              <Text
                variant="bodySmall"
                weight={activeFilter === 'completed' ? 'semibold' : 'regular'}
                color={activeFilter === 'completed' ? category.color : Colors.gray[700]}
              >
                Completed
              </Text>
            </TouchableOpacity>
          </View>

          {filteredLessons.map((lesson, index) => (
            <LessonCard 
              key={lesson.id}
              lesson={{
                ...lesson,
                categoryColor: category.color,
                categoryName: category.name,
                lessonNumber: index + 1
              }}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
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
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  description: {
    marginTop: Layout.spacing.sm,
    opacity: 0.9,
  },
  statsContainer: {
    marginTop: -20,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  statsCard: {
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
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    marginRight: Layout.spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  lessonsContainer: {
    paddingHorizontal: Layout.spacing.lg,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.white,
    marginRight: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activeFilterButton: {
    backgroundColor: Colors.primary[50],
  },
  footer: {
    height: 40,
  },
});