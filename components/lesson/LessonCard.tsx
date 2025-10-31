import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, Calendar, ChartBar as BarChart3 } from 'lucide-react-native';
import { format } from 'date-fns';
import { Lesson } from '@/types';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

interface LessonCardProps {
  lesson: Lesson;
  onPress?: () => void;
}

export function LessonCard({ lesson, onPress }: LessonCardProps) {
  const { title, duration, difficulty, status, scheduledFor, quizScore } = lesson;
  
  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'beginner':
        return Colors.accent[500];
      case 'intermediate':
        return Colors.warning[500];
      case 'advanced':
        return Colors.secondary[500];
      default:
        return Colors.accent[500];
    }
  };
  
  const getStatusStyles = () => {
    switch (status) {
      case 'upcoming':
        return {
          container: { backgroundColor: Colors.info[50] },
          text: { color: Colors.info[500] },
        };
      case 'completed':
        return {
          container: { backgroundColor: Colors.accent[50] },
          text: { color: Colors.accent[500] },
        };
      case 'missed':
        return {
          container: { backgroundColor: Colors.error[50] },
          text: { color: Colors.error[500] },
        };
      default:
        return {
          container: { backgroundColor: Colors.info[50] },
          text: { color: Colors.info[500] },
        };
    }
  };
  
  const statusStyles = getStatusStyles();
  const difficultyColor = getDifficultyColor();
  const lessonDate = new Date(scheduledFor);
  
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card variant="elevated" style={styles.card}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text variant="subheading" weight="semibold" numberOfLines={1} style={styles.title}>
              {title}
            </Text>
          </View>
          <View style={[styles.statusContainer, statusStyles.container]}>
            <Text variant="caption" style={statusStyles.text} weight="medium">
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </View>
        </View>
        
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Clock size={16} color={Colors.gray[500]} style={styles.infoIcon} />
            <Text variant="caption" color={Colors.gray[500]}>
              {duration} min
            </Text>
          </View>
          
          <View style={styles.infoItem}>
            <Calendar size={16} color={Colors.gray[500]} style={styles.infoIcon} />
            <Text variant="caption" color={Colors.gray[500]}>
              {format(lessonDate, 'MMM d, h:mm a')}
            </Text>
          </View>
        </View>
        
        <View style={styles.footer}>
          <View style={[styles.difficultyContainer, { borderColor: difficultyColor }]}>
            <Text variant="caption" color={difficultyColor} weight="medium">
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Text>
          </View>
          
          {status === 'completed' && quizScore !== undefined && (
            <View style={styles.scoreContainer}>
              <BarChart3 size={16} color={Colors.accent[500]} style={styles.infoIcon} />
              <Text variant="caption" color={Colors.accent[500]} weight="medium">
                Score: {quizScore}%
              </Text>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  titleContainer: {
    flex: 1,
    marginRight: Layout.spacing.sm,
  },
  title: {
    flex: 1,
  },
  statusContainer: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.sm,
  },
  infoContainer: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  infoIcon: {
    marginRight: Layout.spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyContainer: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.sm,
    borderWidth: 1,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});