import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Award, BookOpen, Clock, Check, Flame } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { StatCard } from '@/components/analytics/StatCard';
import { ActivityChart } from '@/components/analytics/ActivityChart';
import { Card } from '@/components/ui/Card';
import { useAnalyticsStore } from '@/stores/analyticsStore';
import { useLessonStore } from '@/stores/lessonStore';

export default function DashboardScreen() {
  const { fetchAnalytics, analytics } = useAnalyticsStore();
  const { fetchSubjects, subjects } = useLessonStore();
  
  useEffect(() => {
    fetchAnalytics('1'); // Use user ID in a real app
    fetchSubjects();
  }, [fetchAnalytics, fetchSubjects]);
  
  if (!analytics) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Dashboard
          </Text>
        </View>
        <Text variant="body" align="center">Loading analytics...</Text>
      </View>
    );
  }
  
  // Prepare data for weekly activity chart
  const weeklyActivityData = {
    labels: Object.keys(analytics.weeklyActivity).map(date => {
      const d = new Date(date);
      return d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3);
    }),
    datasets: [
      {
        data: Object.values(analytics.weeklyActivity)
      },
    ],
  };
  
  // Prepare data for subject performance chart
  const subjectNames = subjects.map(s => s.name.slice(0, 3));
  const subjectScores = subjects.map(s => {
    const subjectData = analytics.subjects[s.id];
    return subjectData ? subjectData.averageScore : 0;
  });
  
  const subjectPerformanceData = {
    labels: subjectNames,
    datasets: [
      {
        data: subjectScores
      },
    ],
  };
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Dashboard
          </Text>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <StatCard
                title="Learning Streak"
                value={analytics.streakDays}
                icon={<Flame size={24} color={Colors.primary[500]} />}
                color={Colors.primary[500]}
                unit="days"
              />
            </View>
            <View style={styles.statCard}>
              <StatCard
                title="Lessons Completed"
                value={analytics.totalLessonsCompleted}
                icon={<BookOpen size={24} color={Colors.secondary[500]} />}
                color={Colors.secondary[500]}
              />
            </View>
          </View>
          
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <StatCard
                title="Avg. Score"
                value={Object.values(analytics.subjects).reduce((acc, s) => acc + s.averageScore, 0) / Object.keys(analytics.subjects).length}
                icon={<Award size={24} color={Colors.accent[500]} />}
                color={Colors.accent[500]}
                unit="%"
              />
            </View>
            <View style={styles.statCard}>
              <StatCard
                title="Time Spent"
                value={Object.values(analytics.subjects).reduce((acc, s) => acc + s.timeSpent, 0)}
                icon={<Clock size={24} color={Colors.warning[500]} />}
                color={Colors.warning[500]}
                unit="min"
              />
            </View>
          </View>
        </View>
        
        <ActivityChart
          title="Weekly Activity"
          data={weeklyActivityData}
        />
        
        <ActivityChart
          title="Subject Performance"
          data={subjectPerformanceData}
        />
        
        <Card variant="elevated" style={styles.achievementsCard}>
          <Text variant="subheading" weight="semibold" style={styles.cardTitle}>
            Recent Achievements
          </Text>
          
          <View style={styles.achievementItem}>
            <View style={[styles.achievementIcon, { backgroundColor: Colors.primary[50] }]}>
              <Flame size={24} color={Colors.primary[500]} />
            </View>
            <View style={styles.achievementContent}>
              <Text variant="body" weight="semibold">
                10-Day Streak
              </Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                You've learned for 10 consecutive days!
              </Text>
            </View>
          </View>
          
          <View style={styles.achievementItem}>
            <View style={[styles.achievementIcon, { backgroundColor: Colors.accent[50] }]}>
              <Award size={24} color={Colors.accent[500]} />
            </View>
            <View style={styles.achievementContent}>
              <Text variant="body" weight="semibold">
                Perfect Score
              </Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                You got 100% on a Science quiz
              </Text>
            </View>
          </View>
          
          <View style={styles.achievementItem}>
            <View style={[styles.achievementIcon, { backgroundColor: Colors.secondary[50] }]}>
              <BookOpen size={24} color={Colors.secondary[500]} />
            </View>
            <View style={styles.achievementContent}>
              <Text variant="body" weight="semibold">
                Subject Master
              </Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                Completed 5 Math lessons
              </Text>
            </View>
          </View>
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
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.md,
  },
  statsContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  statCard: {
    flex: 1,
    marginHorizontal: Layout.spacing.xs,
  },
  achievementsCard: {
    margin: Layout.spacing.lg,
    padding: Layout.spacing.md,
    marginTop: 0,
  },
  cardTitle: {
    marginBottom: Layout.spacing.md,
  },
  achievementItem: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  achievementContent: {
    flex: 1,
  },
  footer: {
    height: 40,
  },
});