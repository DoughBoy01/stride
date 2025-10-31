import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Clock, Save } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useLessonStore } from '@/stores/lessonStore';
import { useScheduleStore } from '@/stores/scheduleStore';
import { useAuthStore } from '@/stores/authStore';

// Only import DateTimePicker for native platforms
let DateTimePicker: any = null;
if (Platform.OS !== 'web') {
  DateTimePicker = require('@react-native-community/datetimepicker').default;
}

export default function CreateScheduleScreen() {
  const router = useRouter();
  const { subjects } = useLessonStore();
  const { createSchedule } = useScheduleStore();
  const { user } = useAuthStore();
  
  const [timeSlot, setTimeSlot] = useState(new Date(new Date().setHours(7, 30, 0, 0)));
  const [showTimePicker, setShowTimePicker] = useState(false);
  
  const [selectedDays, setSelectedDays] = useState<Record<string, boolean>>({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: false,
    sunday: false,
  });
  
  const [selectedSubjects, setSelectedSubjects] = useState<Record<string, boolean>>(
    subjects.reduce((acc, subject) => {
      acc[subject.id] = true;
      return acc;
    }, {} as Record<string, boolean>)
  );
  
  const handleTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setTimeSlot(selectedTime);
    }
  };
  
  const handleTimePickerPress = () => {
    if (Platform.OS === 'web') {
      // On web, we'll use a simpler approach since the native DateTimePicker isn't available
      // Here we could implement a web-specific time picker or just show a message
      const hours = prompt('Enter hour (0-23):', timeSlot.getHours().toString());
      const minutes = prompt('Enter minutes (0-59):', timeSlot.getMinutes().toString());
      
      if (hours !== null && minutes !== null) {
        const newTime = new Date(timeSlot);
        newTime.setHours(parseInt(hours, 10), parseInt(minutes, 10));
        setTimeSlot(newTime);
      }
    } else {
      setShowTimePicker(true);
    }
  };
  
  const handleDayToggle = (day: string) => {
    setSelectedDays(prev => ({
      ...prev,
      [day]: !prev[day],
    }));
  };
  
  const handleSubjectToggle = (subjectId: string) => {
    setSelectedSubjects(prev => ({
      ...prev,
      [subjectId]: !prev[subjectId],
    }));
  };
  
  const formatTimeSlot = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };
  
  const handleCreateSchedule = async () => {
    const days = Object.entries(selectedDays)
      .filter(([_, isSelected]) => isSelected)
      .map(([day]) => day);
    
    const subjectIds = Object.entries(selectedSubjects)
      .filter(([_, isSelected]) => isSelected)
      .map(([subjectId]) => subjectId);
    
    const hours = timeSlot.getHours().toString().padStart(2, '0');
    const minutes = timeSlot.getMinutes().toString().padStart(2, '0');
    const formattedTimeSlot = `${hours}:${minutes}`;
    
    await createSchedule({
      userId: user?.id || '1',
      days: days as any[],
      timeSlot: formattedTimeSlot,
      subjects: subjectIds,
      active: true,
    });
    
    router.back();
  };
  
  const atLeastOneDaySelected = Object.values(selectedDays).some(isSelected => isSelected);
  const atLeastOneSubjectSelected = Object.values(selectedSubjects).some(isSelected => isSelected);
  const isFormValid = atLeastOneDaySelected && atLeastOneSubjectSelected;
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold" style={styles.title}>
            Create Schedule
          </Text>
          <Text variant="body" color={Colors.text.secondary} style={styles.subtitle}>
            Set up your preferred learning times
          </Text>
        </View>
        
        <Card variant="default" style={styles.section}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Wake-up Time
          </Text>
          <Text variant="bodySmall" color={Colors.gray[500]} style={styles.sectionDescription}>
            Choose a time between 5:00 AM and 9:00 AM
          </Text>
          
          <TouchableOpacity
            style={styles.timePickerButton}
            onPress={handleTimePickerPress}
          >
            <Clock size={24} color={Colors.primary[500]} style={styles.timeIcon} />
            <Text variant="heading3" weight="semibold" color={Colors.primary[500]}>
              {formatTimeSlot(timeSlot)}
            </Text>
          </TouchableOpacity>
          
          {showTimePicker && Platform.OS !== 'web' && DateTimePicker && (
            <DateTimePicker
              value={timeSlot}
              mode="time"
              is24Hour={false}
              display="default"
              onChange={handleTimeChange}
            />
          )}
        </Card>
        
        <Card variant="default" style={styles.section}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Days of the Week
          </Text>
          <Text variant="bodySmall" color={Colors.gray[500]} style={styles.sectionDescription}>
            Select days to receive lessons
          </Text>
          
          <View style={styles.daysContainer}>
            {Object.entries(selectedDays).map(([day, isSelected]) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayItem,
                  isSelected && styles.selectedDayItem,
                ]}
                onPress={() => handleDayToggle(day)}
              >
                <Text
                  variant="bodySmall"
                  weight="medium"
                  color={isSelected ? Colors.white : Colors.text.primary}
                >
                  {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.quickSelectContainer}>
            <TouchableOpacity
              style={styles.quickSelectButton}
              onPress={() => setSelectedDays({
                monday: true,
                tuesday: true,
                wednesday: true,
                thursday: true,
                friday: true,
                saturday: false,
                sunday: false,
              })}
            >
              <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
                Weekdays
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickSelectButton}
              onPress={() => setSelectedDays({
                monday: false,
                tuesday: false,
                wednesday: false,
                thursday: false,
                friday: false,
                saturday: true,
                sunday: true,
              })}
            >
              <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
                Weekends
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickSelectButton}
              onPress={() => setSelectedDays({
                monday: true,
                tuesday: true,
                wednesday: true,
                thursday: true,
                friday: true,
                saturday: true,
                sunday: true,
              })}
            >
              <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
                All Days
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
        
        <Card variant="default" style={styles.section}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Select Subjects
          </Text>
          <Text variant="bodySmall" color={Colors.gray[500]} style={styles.sectionDescription}>
            Choose subjects to include in your schedule
          </Text>
          
          <View style={styles.subjectsContainer}>
            {subjects.map(subject => (
              <View key={subject.id} style={styles.subjectItem}>
                <View style={styles.subjectInfo}>
                  <View style={[styles.subjectIcon, { backgroundColor: subject.color + '20' }]}>
                    <Text variant="bodySmall" color={subject.color} weight="bold">
                      {subject.name.charAt(0)}
                    </Text>
                  </View>
                  <Text variant="body" weight="medium">
                    {subject.name}
                  </Text>
                </View>
                <Switch
                  value={selectedSubjects[subject.id] || false}
                  onValueChange={() => handleSubjectToggle(subject.id)}
                  trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
                  thumbColor={selectedSubjects[subject.id] ? Colors.primary[500] : Colors.gray[500]}
                />
              </View>
            ))}
          </View>
        </Card>
        
        <Button
          title="Create Schedule"
          leftIcon={<Save size={20} color={Colors.white} />}
          variant="primary"
          size="lg"
          isFullWidth
          disabled={!isFormValid}
          onPress={handleCreateSchedule}
          style={styles.createButton}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.md,
  },
  backButton: {
    marginBottom: Layout.spacing.md,
  },
  title: {
    marginBottom: Layout.spacing.xs,
  },
  subtitle: {
    marginBottom: Layout.spacing.lg,
  },
  section: {
    marginHorizontal: Layout.spacing.lg,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  sectionTitle: {
    marginBottom: 4,
  },
  sectionDescription: {
    marginBottom: Layout.spacing.md,
  },
  timePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Layout.spacing.md,
    backgroundColor: Colors.primary[50],
    borderRadius: Layout.borderRadius.md,
  },
  timeIcon: {
    marginRight: Layout.spacing.sm,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Layout.spacing.md,
  },
  dayItem: {
    width: 40,
    height: 40,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedDayItem: {
    backgroundColor: Colors.primary[500],
  },
  quickSelectContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickSelectButton: {
    paddingVertical: Layout.spacing.xs,
    paddingHorizontal: Layout.spacing.sm,
  },
  subjectsContainer: {
    marginTop: Layout.spacing.xs,
  },
  subjectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Layout.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  subjectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subjectIcon: {
    width: 32,
    height: 32,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  createButton: {
    margin: Layout.spacing.lg,
    marginTop: 0,
    marginBottom: 40,
  },
});