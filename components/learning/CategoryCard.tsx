import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { BookOpen, Calculator, FlaskRound as Flask, Globe } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  onPress?: () => void;
  style?: ViewStyle;
}

export function CategoryCard({ category, onPress, style }: CategoryCardProps) {
  const getIconComponent = () => {
    switch (category.icon) {
      case 'calculator':
        return <Calculator size={24} color={category.color} />;
      case 'flask':
        return <Flask size={24} color={category.color} />;
      case 'globe':
        return <Globe size={24} color={category.color} />;
      case 'book':
      default:
        return <BookOpen size={24} color={category.color} />;
    }
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.7}
      style={style}
    >
      <Card variant="elevated" style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
          {getIconComponent()}
        </View>
        <Text variant="subheading" weight="semibold" style={styles.title}>
          {category.name}
        </Text>
        <Text variant="caption" color={Colors.gray[600]} numberOfLines={2} style={styles.description}>
          {category.description}
        </Text>
        <View style={styles.statsContainer}>
          <Text variant="caption" color={Colors.gray[500]}>
            {category.lessonCount} lessons
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Layout.spacing.md,
    height: '100%',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  title: {
    marginBottom: 4,
  },
  description: {
    marginBottom: Layout.spacing.sm,
    flexGrow: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});