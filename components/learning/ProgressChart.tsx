import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/Text';
import Colors from '@/constants/Colors';
import Svg, { Circle } from 'react-native-svg';

interface ProgressChartProps {
  progress: number;
  size: number;
  strokeWidth: number;
  color: string;
  bgColor?: string;
  showLabel?: boolean;
}

export function ProgressChart({
  progress,
  size,
  strokeWidth,
  color,
  bgColor = Colors.gray[200],
  showLabel = false
}: ProgressChartProps) {
  // Ensure progress is between 0 and 100
  const validProgress = Math.min(Math.max(progress, 0), 100);
  
  // Calculate radius and center
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  
  // Calculate the circumference
  const circumference = 2 * Math.PI * radius;
  
  // Calculate the dash offset based on progress
  const dashOffset = circumference - (circumference * validProgress) / 100;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Background Circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        
        {/* Progress Circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          fill="transparent"
          transform={`rotate(-90, ${center}, ${center})`}
        />
      </Svg>
      
      {showLabel && (
        <View style={styles.labelContainer}>
          <Text variant="caption" weight="semibold" color={color}>
            {Math.round(validProgress)}%
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});