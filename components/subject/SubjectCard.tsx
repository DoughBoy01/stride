import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Book, Calculator, FlaskRound as Flask, Globe } from 'lucide-react-native';
import { Subject } from '@/types';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

interface SubjectCardProps {
  subject: Subject;
  onPress?: () => void;
  compact?: boolean;
}

export function SubjectCard({ subject, onPress, compact = false }: SubjectCardProps) {
  const { name, icon, color, progress, totalLessons, completedLessons } = subject;
  
  const getSubjectIcon = () => {
    switch (icon) {
      case 'calculator':
        return <Calculator size={24} color={color} />;
      case 'flask':
        return <Flask size={24} color={color} />;
      case 'book':
        return <Book size={24} color={color} />;
      case 'globe':
        return <Globe size={24} color={color} />;
      default:
        return <Book size={24} color={color} />;
    }
  };
  
  if (compact) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Card variant="elevated" style={[styles.compactCard, { borderLeftColor: color }]}>
          <View style={styles.compactIconContainer}>
            {getSubjectIcon()}
          </View>
          <View style={styles.compactContent}>
            <Text variant="bodySmall" weight="semibold" numberOfLines={1}>
              {name}
            </Text>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progress}%`, backgroundColor: color },
                  ]}
                />
              </View>
              <Text variant="caption" color={Colors.gray[500]}>
                {progress}%
              </Text>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  }
  
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card variant="elevated" style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          {getSubjectIcon()}
        </View>
        <View style={styles.content}>
          <Text variant="subheading" weight="semibold">
            {name}
          </Text>
          <View style={styles.statsContainer}>
            <Text variant="caption" color={Colors.gray[500]}>
              {completedLessons}/{totalLessons} Lessons
            </Text>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%`, backgroundColor: color },
                ]}
              />
            </View>
            <Text variant="caption" color={Colors.gray[500]}>
              {progress}%
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: Layout.spacing.xs,
    marginBottom: Layout.spacing.xs,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.gray[200],
    borderRadius: Layout.borderRadius.full,
    marginRight: Layout.spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Layout.borderRadius.full,
  },
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.sm,
    marginBottom: Layout.spacing.sm,
    borderLeftWidth: 4,
  },
  compactIconContainer: {
    marginRight: Layout.spacing.sm,
  },
  compactContent: {
    flex: 1,
  },
});