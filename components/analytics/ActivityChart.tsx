import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

interface ActivityChartProps {
  title: string;
  data: {
    labels: string[];
    datasets: {
      data: number[];
    }[];
  };
}

export function ActivityChart({ title, data }: ActivityChartProps) {
  const screenWidth = Dimensions.get('window').width - 32; // Adjust for padding
  
  const chartConfig = {
    backgroundGradientFrom: Colors.white,
    backgroundGradientTo: Colors.white,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(79, 70, 229, ${opacity})`, // Primary color with opacity
    labelColor: (opacity = 1) => `rgba(55, 65, 81, ${opacity})`, // Gray-700 with opacity
    barPercentage: 0.6,
    barRadius: 4,
    propsForLabels: {
      fontSize: 10,
    }
  };
  
  // Modified chart data to work better with the BarChart component
  const chartData = {
    labels: data.labels,
    datasets: data.datasets.map(dataset => ({
      data: dataset.data
    }))
  };
  
  return (
    <Card variant="elevated" style={styles.card}>
      <Text variant="subheading" weight="semibold" style={styles.title}>
        {title}
      </Text>
      
      <View style={styles.chartContainer}>
        <BarChart
          data={chartData}
          width={screenWidth - Layout.spacing.lg * 2}
          height={180}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={chartConfig}
          showBarTops={false}
          fromZero
          style={styles.chart}
          withInnerLines={false}
          segments={4}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  title: {
    marginBottom: Layout.spacing.md,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    marginVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.md,
  },
});