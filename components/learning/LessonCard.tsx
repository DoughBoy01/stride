import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, BookOpen, CircleCheck as CheckCircle, Play } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { ProgressChart } from './ProgressChart';
import { Lesson } from '@/types';

interface LessonCardProps {
  lesson: Lesson & {
    categoryColor?: string;
    categoryName?: string;
    lessonNumber?: number;
  };
  onPress?: () => void;
}

export function LessonCard({ lesson, onPress }: LessonCardProps) {
  const {
    title,
    description,
    duration,
    progress = 0,
    completed,
    contentType,
    categoryColor = Colors.primary[500],
    categoryName,
    lessonNumber
  } = lesson;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.container}
    >
      <Card variant="elevated" style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.lessonInfo}>
            {categoryName && (
              <View style={[styles.categoryTag, { backgroundColor: categoryColor + '20' }]}>
                <Text variant="caption" weight="medium" color={categoryColor}>
                  {categoryName}
                </Text>
              </View>
            )}
            
            <Text variant="subheading" weight="semibold" style={styles.title} numberOfLines={2}>
              {title}
            </Text>
            
            {description && (
              <Text variant="bodySmall" color={Colors.gray[600]} style={styles.description} numberOfLines={2}>
                {description}
              </Text>
            )}
            
            <View style={styles.metaContainer}>
              <View style={styles.metaItem}>
                <Clock size={14} color={Colors.gray[500]} style={styles.metaIcon} />
                <Text variant="caption" color={Colors.gray[500]}>
                  {duration} min
                </Text>
              </View>
              
              {lessonNumber && (
                <View style={styles.metaItem}>
                  <BookOpen size={14} color={Colors.gray[500]} style={styles.metaIcon} />
                  <Text variant="caption" color={Colors.gray[500]}>
                    Lesson {lessonNumber}
                  </Text>
                </View>
              )}
              
              {contentType && (
                <View style={styles.metaItem}>
                  <Play size={14} color={Colors.gray[500]} style={styles.metaIcon} />
                  <Text variant="caption" color={Colors.gray[500]}>
                    {contentType === 'video' ? 'Video' : 'Audio'}
                  </Text>
                </View>
              )}
            </View>
          </View>
          
          <View style={styles.progressContainer}>
            {completed ? (
              <View style={[styles.completedBadge, { backgroundColor: Colors.accent[500] }]}>
                <CheckCircle size={16} color={Colors.white} />
              </View>
            ) : (
              <ProgressChart
                progress={progress}
                size={36}
                strokeWidth={4}
                color={categoryColor}
              />
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.md,
  },
  card: {
    padding: Layout.spacing.md,
  },
  cardContent: {
    flexDirection: 'row',
  },
  lessonInfo: {
    flex: 1,
    marginRight: Layout.spacing.md,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Layout.borderRadius.sm,
    marginBottom: 4,
  },
  title: {
    marginBottom: 4,
  },
  description: {
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  metaIcon: {
    marginRight: 4,
  },
  progressContainer: {
    justifyContent: 'center',
  },
  completedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});