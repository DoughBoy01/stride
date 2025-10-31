import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Award, TrendingUp, CloudLightning as Lightning, ChevronRight, Clock } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CategoryCard } from '@/components/learning/CategoryCard';
import { LessonCard } from '@/components/learning/LessonCard';
import { ProgressChart } from '@/components/learning/ProgressChart';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function HomeScreen() {
  const router = useRouter();
  const { categories, lessons, fetchRecommendedLessons } = useLessonsStore();
  const { overallProgress, streakDays, lessonsCompleted } = useProgressStore();
  const windowWidth = Dimensions.get('window').width;
  
  const recommendedLessons = fetchRecommendedLessons();
  const featuredCategories = categories.slice(0, 4);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[Colors.primary[700], Colors.primary[500]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.profileContainer}>
            <View>
              <Text variant="body" weight="medium" color={Colors.white} style={{ opacity: 0.9 }}>
                Good morning,
              </Text>
              <Text variant="heading2" weight="bold" color={Colors.white}>
                Alex
              </Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/profile')}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100' }}
                style={styles.avatar}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                <Award size={20} color={Colors.white} />
              </View>
              <Text variant="heading3" weight="bold" color={Colors.white}>
                {lessonsCompleted}
              </Text>
              <Text variant="caption" color={Colors.white} style={{ opacity: 0.9 }}>
                Lessons completed
              </Text>
            </View>
            
            <View style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                <TrendingUp size={20} color={Colors.white} />
              </View>
              <Text variant="heading3" weight="bold" color={Colors.white}>
                {overallProgress}%
              </Text>
              <Text variant="caption" color={Colors.white} style={{ opacity: 0.9 }}>
                Overall progress
              </Text>
            </View>
            
            <View style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                <Lightning size={20} color={Colors.white} />
              </View>
              <Text variant="heading3" weight="bold" color={Colors.white}>
                {streakDays}
              </Text>
              <Text variant="caption" color={Colors.white} style={{ opacity: 0.9 }}>
                Day streak
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.continueSection}>
          <Card variant="elevated" style={styles.continueCard}>
            <View style={styles.continueCardHeader}>
              <Text variant="subheading" weight="semibold">
                Continue Learning
              </Text>
              <TouchableOpacity style={styles.viewAllButton} onPress={() => router.push('/learn')}>
                <Text variant="caption" weight="medium" color={Colors.primary[500]}>
                  View All
                </Text>
                <ChevronRight size={16} color={Colors.primary[500]} />
              </TouchableOpacity>
            </View>

            {recommendedLessons.length > 0 ? (
              <TouchableOpacity 
                style={styles.currentLessonContainer}
                onPress={() => router.push(`/lesson/${recommendedLessons[0].id}`)}
              >
                <View style={styles.lessonInfo}>
                  <View style={[styles.categoryTag, { backgroundColor: recommendedLessons[0].categoryColor + '20' }]}>
                    <Text variant="caption" weight="medium" color={recommendedLessons[0].categoryColor}>
                      {recommendedLessons[0].categoryName}
                    </Text>
                  </View>
                  <Text variant="subheading" weight="bold" style={styles.lessonTitle} numberOfLines={2}>
                    {recommendedLessons[0].title}
                  </Text>
                  <View style={styles.lessonMeta}>
                    <Clock size={14} color={Colors.gray[500]} />
                    <Text variant="caption" color={Colors.gray[500]} style={styles.lessonDuration}>
                      {recommendedLessons[0].duration} min
                    </Text>
                  </View>
                </View>
                <View style={styles.lessonProgress}>
                  <ProgressChart 
                    progress={recommendedLessons[0].progress || 0} 
                    size={60} 
                    strokeWidth={6} 
                    color={Colors.primary[500]} 
                  />
                </View>
              </TouchableOpacity>
            ) : (
              <View style={styles.emptyState}>
                <Text variant="body" color={Colors.gray[500]} align="center">
                  Start learning to see your progress here!
                </Text>
                <Button 
                  title="Browse Courses" 
                  variant="primary" 
                  style={styles.browseButton}
                  onPress={() => router.push('/explore')}
                />
              </View>
            )}
          </Card>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text variant="subheading" weight="semibold">
              Featured Categories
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

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {featuredCategories.map((category) => (
              <CategoryCard 
                key={category.id}
                category={category}
                onPress={() => router.push(`/category/${category.id}`)}
                style={styles.categoryCard}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text variant="subheading" weight="semibold">
              Recommended For You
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

          {recommendedLessons.slice(0, 3).map((lesson) => (
            <LessonCard 
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
        </View>

        <View style={styles.promoBanner}>
          <LinearGradient
            colors={[Colors.secondary[700], Colors.secondary[500]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.promoContent}
          >
            <View style={styles.promoTextContainer}>
              <Text variant="subheading" weight="bold" color={Colors.white}>
                Complete Your First Assessment
              </Text>
              <Text variant="body" color={Colors.white} style={{ opacity: 0.9 }}>
                Earn a certificate and track your progress
              </Text>
              <Button 
                title="Start Now" 
                variant="outline" 
                style={styles.promoButton}
                onPress={() => router.push('/learn')}
              />
            </View>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=200' }}
              style={styles.promoImage}
            />
          </LinearGradient>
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
    paddingBottom: 30,
  },
  profileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    alignItems: 'center',
    width: '30%',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  continueSection: {
    marginTop: -20,
    paddingHorizontal: Layout.spacing.lg,
  },
  continueCard: {
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
  },
  continueCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentLessonContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.gray[50],
    borderRadius: Layout.borderRadius.md,
    padding: Layout.spacing.md,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lessonInfo: {
    flex: 1,
    marginRight: Layout.spacing.md,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Layout.borderRadius.sm,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  lessonTitle: {
    marginBottom: 8,
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonDuration: {
    marginLeft: 4,
  },
  lessonProgress: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    padding: Layout.spacing.lg,
    alignItems: 'center',
  },
  browseButton: {
    marginTop: Layout.spacing.md,
  },
  sectionContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginTop: Layout.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  categoriesContainer: {
    paddingRight: Layout.spacing.lg,
  },
  categoryCard: {
    marginRight: Layout.spacing.md,
    width: 140,
  },
  promoBanner: {
    marginTop: Layout.spacing.xl,
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  promoContent: {
    flexDirection: 'row',
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    overflow: 'hidden',
  },
  promoTextContainer: {
    flex: 1,
    paddingRight: Layout.spacing.md,
  },
  promoImage: {
    width: 100,
    height: '100%',
    borderRadius: Layout.borderRadius.md,
  },
  promoButton: {
    marginTop: Layout.spacing.md,
    borderColor: Colors.white,
  },
  footer: {
    height: 40,
  },
});