import React from 'react';
import { View, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Clock, Calendar, CreditCard as Edit, Trash2 } from 'lucide-react-native';
import { Schedule } from '@/types';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Card } from '../ui/Card';
import { Text } from '../ui/Text';

interface ScheduleCardProps {
  schedule: Schedule;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ScheduleCard({ schedule, onToggle, onEdit, onDelete }: ScheduleCardProps) {
  const { days, timeSlot, subjects, active } = schedule;
  
  const formatDays = () => {
    if (days.length === 7) {
      return 'Every day';
    } else if (days.length === 5 && 
              days.includes('monday') && 
              days.includes('tuesday') && 
              days.includes('wednesday') && 
              days.includes('thursday') && 
              days.includes('friday')) {
      return 'Weekdays';
    } else if (days.length === 2 && 
              days.includes('saturday') && 
              days.includes('sunday')) {
      return 'Weekends';
    } else {
      return days.map(day => day.charAt(0).toUpperCase() + day.slice(1, 3)).join(', ');
    }
  };
  
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };
  
  return (
    <Card variant="elevated" style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text variant="subheading" weight="semibold">
            {formatDays()}
          </Text>
          <View style={[styles.statusContainer, active ? styles.activeStatus : styles.inactiveStatus]}>
            <Text 
              variant="caption" 
              weight="medium"
              color={active ? Colors.accent[500] : Colors.gray[500]}
            >
              {active ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>
        <Switch
          value={active}
          onValueChange={onToggle}
          trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
          thumbColor={active ? Colors.primary[500] : Colors.gray[500]}
        />
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.infoItem}>
          <Clock size={16} color={Colors.gray[500]} style={styles.infoIcon} />
          <Text variant="body" color={Colors.text.primary}>
            {formatTime(timeSlot)}
          </Text>
        </View>
        
        <View style={styles.infoItem}>
          <Calendar size={16} color={Colors.gray[500]} style={styles.infoIcon} />
          <Text variant="body" color={Colors.text.primary}>
            {subjects.length} Subject{subjects.length !== 1 ? 's' : ''}
          </Text>
        </View>
      </View>
      
      <View style={styles.footer}>
        <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
          <Edit size={20} color={Colors.primary[500]} />
          <Text variant="bodySmall" color={Colors.primary[500]} weight="medium" style={styles.actionText}>
            Edit
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
          <Trash2 size={20} color={Colors.error[500]} />
          <Text variant="bodySmall" color={Colors.error[500]} weight="medium" style={styles.actionText}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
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
    marginBottom: Layout.spacing.md,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.sm,
    marginLeft: Layout.spacing.sm,
  },
  activeStatus: {
    backgroundColor: Colors.accent[50],
  },
  inactiveStatus: {
    backgroundColor: Colors.gray[200],
  },
  infoContainer: {
    marginBottom: Layout.spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  infoIcon: {
    marginRight: Layout.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    paddingTop: Layout.spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Layout.spacing.lg,
  },
  actionText: {
    marginLeft: Layout.spacing.xs,
  },
});