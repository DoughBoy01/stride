import React from 'react';
import { Text as RNText, StyleSheet, TextProps as RNTextProps } from 'react-native';
import Colors from '@/constants/Colors';

interface TextProps extends RNTextProps {
  variant?: 'display' | 'heading1' | 'heading2' | 'heading3' | 'subheading' | 'body' | 'bodySmall' | 'caption';
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export function Text({
  variant = 'body',
  color = Colors.text.primary,
  align = 'left',
  weight = 'regular',
  style,
  ...props
}: TextProps) {
  const fontFamily = getFontFamily(weight);
  
  return (
    <RNText
      style={[
        styles[variant],
        { color, textAlign: align, fontFamily },
        style,
      ]}
      {...props}
    />
  );
}

function getFontFamily(weight: 'regular' | 'medium' | 'semibold' | 'bold'): string {
  switch (weight) {
    case 'regular':
      return 'Inter-Regular';
    case 'medium':
      return 'Inter-Medium';
    case 'semibold':
      return 'Inter-SemiBold';
    case 'bold':
      return 'Inter-Bold';
    default:
      return 'Inter-Regular';
  }
}

const styles = StyleSheet.create({
  display: {
    fontSize: 36,
    lineHeight: 44,
  },
  heading1: {
    fontSize: 30,
    lineHeight: 36,
  },
  heading2: {
    fontSize: 24,
    lineHeight: 32,
  },
  heading3: {
    fontSize: 20,
    lineHeight: 28,
  },
  subheading: {
    fontSize: 18,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
});