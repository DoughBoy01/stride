import React from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
  unit?: string;
}

export function StatCard({
  title,
  value,
  icon,
  color = Colors.primary[500],
  unit,
}: StatCardProps) {
  return (
    <Card variant="elevated" style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        {icon}
      </View>
      <View style={styles.content}>
        <Text variant="caption" color={Colors.gray[500]}>
          {title}
        </Text>
        <View style={styles.valueContainer}>
          <Text variant="heading2" weight="bold" color={color}>
            {value}
          </Text>
          {unit && (
            <Text variant="bodySmall" color={Colors.gray[500]} style={styles.unit}>
              {unit}
            </Text>
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Layout.spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  content: {},
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  unit: {
    marginLeft: Layout.spacing.xs,
  },
});