import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Clock, Calendar, Info } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ScheduleCard } from '@/components/schedule/ScheduleCard';
import { LessonCard } from '@/components/lesson/LessonCard';
import { useScheduleStore } from '@/stores/scheduleStore';
import { useLessonStore } from '@/stores/lessonStore';
import { format, addDays } from 'date-fns';

export default function ScheduleScreen() {
  const router = useRouter();
  const { fetchSchedules, schedules, toggleScheduleActive } = useScheduleStore();
  const { fetchLessons, lessons } = useLessonStore();
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dateRange, setDateRange] = useState<Date[]>([]);
  
  useEffect(() => {
    fetchSchedules();
    fetchLessons();
  }, [fetchSchedules, fetchLessons]);
  
  useEffect(() => {
    // Generate date range for the calendar strip
    const range = [];
    for (let i = -3; i <= 10; i++) {
      range.push(addDays(new Date(), i));
    }
    setDateRange(range);
  }, []);
  
  const upcomingLessons = lessons
    .filter(lesson => lesson.status === 'upcoming')
    .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
  
  const selectedDateFormatted = selectedDate.toISOString().split('T')[0];
  
  const lessonsForSelectedDate = upcomingLessons.filter(lesson => {
    const lessonDate = new Date(lesson.scheduledFor).toISOString().split('T')[0];
    return lessonDate === selectedDateFormatted;
  });
  
  const renderDateTile = (date: Date) => {
    const isSelected = date.toISOString().split('T')[0] === selectedDate.toISOString().split('T')[0];
    const isToday = date.toISOString().split('T')[0] === new Date().toISOString().split('T')[0];
    
    const lessonsCount = upcomingLessons.filter(lesson => {
      const lessonDate = new Date(lesson.scheduledFor).toISOString().split('T')[0];
      return lessonDate === date.toISOString().split('T')[0];
    }).length;
    
    return (
      <TouchableOpacity
        key={date.toISOString()}
        style={[
          styles.dateTile,
          isSelected && styles.selectedDateTile,
          isToday && styles.todayDateTile,
        ]}
        onPress={() => setSelectedDate(date)}
      >
        <Text
          variant="caption"
          weight="medium"
          color={isSelected ? Colors.white : isToday ? Colors.primary[500] : Colors.gray[500]}
        >
          {format(date, 'EEE')}
        </Text>
        <Text
          variant="subheading"
          weight="bold"
          color={isSelected ? Colors.white : Colors.text.primary}
          style={styles.dateNumber}
        >
          {format(date, 'd')}
        </Text>
        {lessonsCount > 0 && (
          <View
            style={[
              styles.lessonCountBadge,
              isSelected && styles.selectedLessonCountBadge,
            ]}
          >
            <Text
              variant="caption"
              color={isSelected ? Colors.primary[500] : Colors.white}
              style={styles.lessonCount}
            >
              {lessonsCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Schedule
          </Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/create-schedule')}
          >
            <Plus size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.calendarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dateStrip}
          >
            {dateRange.map(renderDateTile)}
          </ScrollView>
        </View>
        
        <View style={styles.dailyScheduleContainer}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            {format(selectedDate, 'EEEE, MMMM d')}
          </Text>
          
          {lessonsForSelectedDate.length > 0 ? (
            lessonsForSelectedDate.map(lesson => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onPress={() => router.push(`/lesson/${lesson.id}`)}
              />
            ))
          ) : (
            <Card variant="outlined" style={styles.emptyStateCard}>
              <Calendar size={40} color={Colors.gray[400]} style={styles.emptyStateIcon} />
              <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
                No lessons scheduled
              </Text>
              <Text variant="body" color={Colors.gray[500]} align="center">
                You don't have any lessons scheduled for this day.
              </Text>
            </Card>
          )}
        </View>
        
        <View style={styles.schedulesContainer}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Your Learning Schedule
          </Text>
          
          {schedules.length > 0 ? (
            schedules.map(schedule => (
              <ScheduleCard
                key={schedule.id}
                schedule={schedule}
                onToggle={() => toggleScheduleActive(schedule.id)}
                onEdit={() => router.push(`/edit-schedule/${schedule.id}`)}
                onDelete={() => {/* Handle delete */}}
              />
            ))
          ) : (
            <Card variant="outlined" style={styles.emptyStateCard}>
              <Clock size={40} color={Colors.gray[400]} style={styles.emptyStateIcon} />
              <Text variant="subheading" weight="semibold" color={Colors.gray[700]} align="center">
                No schedules set up
              </Text>
              <Text variant="body" color={Colors.gray[500]} align="center">
                Create a schedule to receive lessons at your preferred time.
              </Text>
              <Button
                title="Create Schedule"
                leftIcon={<Plus size={18} color={Colors.white} />}
                onPress={() => router.push('/create-schedule')}
                style={styles.createButton}
              />
            </Card>
          )}
        </View>
        
        <Card variant="outlined" style={styles.infoCard}>
          <View style={styles.infoCardHeader}>
            <Info size={20} color={Colors.info[500]} style={styles.infoIcon} />
            <Text variant="subheading" weight="semibold" color={Colors.info[500]}>
              About Scheduling
            </Text>
          </View>
          <Text variant="body" color={Colors.text.secondary}>
            Set your preferred wake-up times between 5:00 AM and 9:00 AM. You can customize delivery frequency for weekdays, weekends, or specific days of the week.
          </Text>
        </Card>
        
        <View style={styles.footer} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.md,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  calendarContainer: {
    marginBottom: Layout.spacing.lg,
  },
  dateStrip: {
    paddingHorizontal: Layout.spacing.lg,
  },
  dateTile: {
    width: 60,
    height: 80,
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  selectedDateTile: {
    backgroundColor: Colors.primary[500],
  },
  todayDateTile: {
    borderWidth: 2,
    borderColor: Colors.primary[500],
  },
  dateNumber: {
    marginTop: 4,
  },
  lessonCountBadge: {
    position: 'absolute',
    bottom: 8,
    backgroundColor: Colors.primary[500],
    width: 16,
    height: 16,
    borderRadius: Layout.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedLessonCountBadge: {
    backgroundColor: Colors.white,
  },
  lessonCount: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  dailyScheduleContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    marginBottom: Layout.spacing.md,
  },
  schedulesContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  emptyStateCard: {
    padding: Layout.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateIcon: {
    marginBottom: Layout.spacing.md,
  },
  createButton: {
    marginTop: Layout.spacing.md,
  },
  infoCard: {
    marginHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
    padding: Layout.spacing.md,
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  infoIcon: {
    marginRight: Layout.spacing.sm,
  },
  footer: {
    height: 40,
  },
});