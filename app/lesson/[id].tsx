import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Clock, Heart, Bookmark, Download, Check, Play, Pause, MessageSquare } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio, Video } from 'expo-av';
import * as Progress from 'react-native-progress';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LessonCard } from '@/components/learning/LessonCard';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function LessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { 
    getLessonById, 
    getCategoryById, 
    getNextLessonById,
    toggleBookmarkLesson,
    updateLessonProgress,
    getLessonContent
  } = useLessonsStore();
  const { updateLessonCompletion } = useProgressStore();
  
  const lesson = getLessonById(id as string);
  const category = lesson ? getCategoryById(lesson.categoryId) : null;
  const nextLesson = lesson ? getNextLessonById(lesson.id) : null;
  
  const [isBookmarked, setIsBookmarked] = useState(lesson?.bookmarked || false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [content, setContent] = useState<any>(null);
  const [contentLoaded, setContentLoaded] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(lesson?.completed || false);
  
  const mediaRef = useRef<Audio.Sound | Video>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  
  useEffect(() => {
    if (lesson) {
      setIsBookmarked(lesson.bookmarked || false);
      setLessonCompleted(lesson.completed || false);
      
      const lessonContent = getLessonContent(lesson.id);
      setContent(lessonContent);
      setContentLoaded(true);
      
      // Save current position as progress
      const progressInterval = setInterval(() => {
        if (position > 0 && duration > 0) {
          const progressPercentage = Math.floor((position / duration) * 100);
          if (progressPercentage > (lesson.progress || 0)) {
            updateLessonProgress(lesson.id, progressPercentage);
          }
          
          // Auto-complete if over 95% watched
          if (progressPercentage >= 95 && !lessonCompleted) {
            handleLessonCompletion();
          }
        }
      }, 5000);
      
      return () => {
        clearInterval(progressInterval);
        if (mediaRef.current) {
          if (lesson.contentType === 'audio') {
            (mediaRef.current as Audio.Sound).unloadAsync();
          } else if (lesson.contentType === 'video') {
            // Stop video if needed
          }
        }
      };
    }
  }, [lesson, position, duration]);
  
  if (!lesson || !category) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text variant="heading2" weight="bold">
            Lesson not found
          </Text>
        </View>
      </View>
    );
  }
  
  const handlePlayPause = async () => {
    if (!mediaRef.current) return;
    
    if (isPlaying) {
      if (lesson.contentType === 'audio') {
        await (mediaRef.current as Audio.Sound).pauseAsync();
      } else {
        await (mediaRef.current as Video).pauseAsync();
      }
    } else {
      if (lesson.contentType === 'audio') {
        await (mediaRef.current as Audio.Sound).playAsync();
      } else {
        await (mediaRef.current as Video).playAsync();
      }
    }
    
    setIsPlaying(!isPlaying);
  };
  
  const handleAudioUpdate = (status: any) => {
    if (status.isLoaded) {
      setDuration(status.durationMillis / 1000);
      setPosition(status.positionMillis / 1000);
      setIsPlaying(status.isPlaying);
    }
  };
  
  const handleVideoUpdate = (status: any) => {
    if (status.isLoaded) {
      setDuration(status.durationMillis / 1000);
      setPosition(status.positionMillis / 1000);
      setIsPlaying(status.isPlaying);
    }
  };
  
  const handleBookmarkToggle = () => {
    toggleBookmarkLesson(lesson.id);
    setIsBookmarked(!isBookmarked);
  };
  
  const handleLessonCompletion = () => {
    if (!lessonCompleted) {
      updateLessonCompletion(lesson.id);
      setLessonCompleted(true);
    }
  };
  
  const handleStartAssessment = () => {
    router.push(`/assessment/${lesson.id}`);
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <LinearGradient
          colors={[category.color, category.color + '80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerControls}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color={Colors.white} />
            </TouchableOpacity>
            
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleBookmarkToggle}
              >
                <Bookmark 
                  size={24} 
                  color={Colors.white} 
                  fill={isBookmarked ? Colors.white : 'transparent'}
                />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.actionButton}
              >
                <Download size={24} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>
          
          <Text variant="body" weight="medium" color={Colors.white} style={{ opacity: 0.9 }}>
            {category.name}
          </Text>
          <Text variant="heading2" weight="bold" color={Colors.white} style={styles.lessonTitle}>
            {lesson.title}
          </Text>
          
          <View style={styles.lessonMeta}>
            <View style={styles.metaItem}>
              <Clock size={16} color={Colors.white} style={styles.metaIcon} />
              <Text variant="body" color={Colors.white} style={{ opacity: 0.9 }}>
                {lesson.duration} min
              </Text>
            </View>
            
            <View style={styles.metaItem}>
              <BookOpen size={16} color={Colors.white} style={styles.metaIcon} />
              <Text variant="body" color={Colors.white} style={{ opacity: 0.9 }}>
                Lesson {lesson.lessonNumber || 1}
              </Text>
            </View>
          </View>
        </LinearGradient>
        
        <View style={styles.mediaContainer}>
          {lesson.contentType === 'video' && contentLoaded && content ? (
            <Video
              ref={mediaRef as any}
              source={{ uri: content.videoUrl }}
              style={styles.videoPlayer}
              useNativeControls
              resizeMode="contain"
              onPlaybackStatusUpdate={handleVideoUpdate}
              posterSource={{ uri: content.thumbnailUrl }}
              posterStyle={styles.videoPlayer}
              usePoster={true}
            />
          ) : lesson.contentType === 'audio' && contentLoaded && content ? (
            <Card variant="elevated" style={styles.audioPlayerCard}>
              <View style={styles.audioPlayerContainer}>
                <TouchableOpacity
                  style={styles.playButton}
                  onPress={handlePlayPause}
                >
                  {isPlaying ? (
                    <Pause size={32} color={Colors.white} />
                  ) : (
                    <Play size={32} color={Colors.white} />
                  )}
                </TouchableOpacity>
                
                <View style={styles.audioProgressContainer}>
                  <Progress.Bar
                    progress={duration > 0 ? position / duration : 0}
                    width={null}
                    height={4}
                    color={category.color}
                    unfilledColor={Colors.gray[200]}
                    borderWidth={0}
                    style={styles.progressBar}
                  />
                  
                  <View style={styles.timeContainer}>
                    <Text variant="caption" color={Colors.gray[500]}>
                      {formatTime(position)}
                    </Text>
                    <Text variant="caption" color={Colors.gray[500]}>
                      {formatTime(duration)}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          ) : (
            <Card variant="elevated" style={styles.loadingContainer}>
              <Text variant="body" color={Colors.gray[500]} align="center">
                Loading content...
              </Text>
            </Card>
          )}
        </View>
        
        <View style={styles.contentContainer}>
          <Card variant="elevated" style={styles.contentCard}>
            <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
              Description
            </Text>
            <Text variant="body" color={Colors.gray[700]} style={styles.description}>
              {lesson.description}
            </Text>
            
            <View style={styles.keyPointsContainer}>
              <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
                Key Points
              </Text>
              
              {content && content.keyPoints ? (
                content.keyPoints.map((point: string, index: number) => (
                  <View key={index} style={styles.keyPoint}>
                    <View style={[styles.keyPointIcon, { backgroundColor: category.color + '20' }]}>
                      <Check size={16} color={category.color} />
                    </View>
                    <Text variant="body" color={Colors.gray[700]} style={styles.keyPointText}>
                      {point}
                    </Text>
                  </View>
                ))
              ) : (
                <Text variant="body" color={Colors.gray[500]}>
                  Loading key points...
                </Text>
              )}
            </View>
            
            <View style={styles.takewaysContainer}>
              <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
                Key Takeaways
              </Text>
              
              <Text variant="body" color={Colors.gray[700]} style={styles.takeawaysText}>
                {content?.summary || "This lesson covers important financial literacy concepts that will help you make better financial decisions."}
              </Text>
            </View>
          </Card>
        </View>
        
        <View style={styles.assessmentContainer}>
          <Card variant="elevated" style={styles.assessmentCard}>
            <View style={styles.assessmentHeader}>
              <MessageSquare size={24} color={category.color} />
              <Text variant="subheading" weight="semibold" style={styles.assessmentTitle}>
                Ready to Test Your Knowledge?
              </Text>
            </View>
            
            <Text variant="body" color={Colors.gray[700]} style={styles.assessmentDescription}>
              Complete the assessment to earn a certificate and track your progress.
            </Text>
            
            <Button
              title={lessonCompleted ? "Retake Assessment" : "Start Assessment"}
              variant="primary"
              leftIcon={<Play size={18} color={Colors.white} />}
              onPress={handleStartAssessment}
              style={styles.assessmentButton}
            />
          </Card>
        </View>
        
        {nextLesson && (
          <View style={styles.nextLessonContainer}>
            <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
              Next Lesson
            </Text>
            
            <LessonCard
              lesson={{
                ...nextLesson,
                categoryColor: category.color,
                categoryName: category.name,
              }}
              onPress={() => router.push(`/lesson/${nextLesson.id}`)}
            />
          </View>
        )}
        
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
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: 30,
  },
  headerControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Layout.spacing.sm,
  },
  lessonTitle: {
    marginBottom: Layout.spacing.md,
  },
  lessonMeta: {
    flexDirection: 'row',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  metaIcon: {
    marginRight: 4,
  },
  mediaContainer: {
    marginTop: -20,
    paddingHorizontal: Layout.spacing.lg,
  },
  videoPlayer: {
    height: 230,
    width: '100%',
    borderRadius: Layout.borderRadius.lg,
    backgroundColor: Colors.black,
  },
  audioPlayerCard: {
    padding: Layout.spacing.md,
  },
  audioPlayerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  audioProgressContainer: {
    flex: 1,
  },
  progressBar: {
    width: '100%',
    marginBottom: 8,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loadingContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginTop: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  contentCard: {
    padding: Layout.spacing.md,
  },
  sectionTitle: {
    marginBottom: Layout.spacing.sm,
  },
  description: {
    marginBottom: Layout.spacing.md,
  },
  keyPointsContainer: {
    marginBottom: Layout.spacing.md,
  },
  keyPoint: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.sm,
  },
  keyPointIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.sm,
  },
  keyPointText: {
    flex: 1,
  },
  takewaysContainer: {
    marginBottom: Layout.spacing.sm,
  },
  takeawaysText: {},
  assessmentContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  assessmentCard: {
    padding: Layout.spacing.md,
  },
  assessmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  assessmentTitle: {
    marginLeft: Layout.spacing.sm,
  },
  assessmentDescription: {
    marginBottom: Layout.spacing.md,
  },
  assessmentButton: {
    alignSelf: 'flex-start',
  },
  nextLessonContainer: {
    paddingHorizontal: Layout.spacing.lg,
  },
  footer: {
    height: 40,
  },
});