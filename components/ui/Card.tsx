import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
}

export function Card({
  variant = 'default',
  padding = 'none',
  style,
  children,
  ...props
}: CardProps) {
  return (
    <View
      style={[
        styles.card,
        styles[variant],
        styles[`padding-${padding}`],
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Layout.borderRadius.lg,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: Colors.white,
  },
  elevated: {
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  outlined: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  'padding-none': {
    padding: 0,
  },
  'padding-small': {
    padding: Layout.spacing.sm,
  },
  'padding-medium': {
    padding: Layout.spacing.md,
  },
  'padding-large': {
    padding: Layout.spacing.lg,
  },
});