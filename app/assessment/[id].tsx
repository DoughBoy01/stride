import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CircleCheck as CheckCircle, Circle as XCircle, ChevronRight, Award } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useLessonsStore } from '@/stores/lessonsStore';
import { useProgressStore } from '@/stores/progressStore';

export default function AssessmentScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getLessonById, getCategoryById, getAssessmentQuestions } = useLessonsStore();
  const { completeAssessment } = useProgressStore();
  
  const lesson = getLessonById(id as string);
  const category = lesson ? getCategoryById(lesson.categoryId) : null;
  const questions = getAssessmentQuestions(id as string);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{[questionId: string]: string | string[]}>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [animationValue] = useState(new Animated.Value(0));
  const scrollViewRef = useRef<ScrollView>(null);
  
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isPassed = score >= 70;
  
  useEffect(() => {
    // Run animation when changing questions
    animationValue.setValue(0);
    Animated.timing(animationValue, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentQuestionIndex]);
  
  if (!lesson || !category || !questions.length) {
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
            Assessment not found
          </Text>
        </View>
      </View>
    );
  }
  
  const handleSelectAnswer = (questionId: string, answer: string) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      // Calculate score
      let correctCount = 0;
      
      questions.forEach(question => {
        const userAnswer = answers[question.id];
        if (userAnswer === question.correctAnswer) {
          correctCount++;
        }
      });
      
      const finalScore = Math.round((correctCount / totalQuestions) * 100);
      setScore(finalScore);
      
      // Mark assessment as completed
      if (finalScore >= 70) {
        completeAssessment(lesson.id, finalScore);
      }
      
      setQuizCompleted(true);
    }
  };
  
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  };
  
  const handleRetryAssessment = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setQuizCompleted(false);
    setScore(0);
  };
  
  const renderQuestion = () => {
    const fadeInAnimation = {
      opacity: animationValue,
      transform: [
        {
          translateX: animationValue.interpolate({
            inputRange: [0, 1],
            outputRange: [50, 0],
          }),
        },
      ],
    };
    
    return (
      <Animated.View style={[styles.questionContainer, fadeInAnimation]}>
        <Text variant="subheading" weight="semibold" style={styles.questionText}>
          {currentQuestion.text}
        </Text>
        
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                answers[currentQuestion.id] === option && styles.selectedOptionButton,
              ]}
              onPress={() => handleSelectAnswer(currentQuestion.id, option)}
            >
              <Text
                variant="body"
                color={answers[currentQuestion.id] === option ? Colors.white : Colors.text.primary}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    );
  };
  
  const renderResults = () => {
    return (
      <View style={styles.resultsContainer}>
        <View style={styles.scoreContainer}>
          <View style={[
            styles.scoreCircle,
            isPassed ? styles.passedScoreCircle : styles.failedScoreCircle
          ]}>
            <Text variant="heading1" weight="bold" color={Colors.white}>
              {score}%
            </Text>
          </View>
        </View>
        
        <Text variant="heading2" weight="bold" align="center" style={styles.resultTitle}>
          {isPassed ? 'Congratulations!' : 'Keep Learning!'}
        </Text>
        
        <Text variant="body" color={Colors.gray[600]} align="center" style={styles.resultMessage}>
          {isPassed
            ? 'You have successfully passed the assessment!'
            : 'You need a score of at least 70% to pass. Try again!'}
        </Text>
        
        <View style={styles.resultsSummary}>
          <View style={styles.resultItem}>
            <Text variant="body" color={Colors.gray[600]}>
              Total Questions:
            </Text>
            <Text variant="body" weight="semibold">
              {totalQuestions}
            </Text>
          </View>
          
          <View style={styles.resultItem}>
            <Text variant="body" color={Colors.gray[600]}>
              Correct Answers:
            </Text>
            <Text variant="body" weight="semibold">
              {Math.round((score / 100) * totalQuestions)}
            </Text>
          </View>
          
          <View style={styles.resultItem}>
            <Text variant="body" color={Colors.gray[600]}>
              Score:
            </Text>
            <Text 
              variant="body" 
              weight="semibold"
              color={isPassed ? Colors.accent[500] : Colors.error[500]}
            >
              {score}%
            </Text>
          </View>
        </View>
        
        <View style={styles.resultButtons}>
          {isPassed ? (
            <>
              <Button
                title="View Certificate"
                variant="primary"
                leftIcon={<Award size={18} color={Colors.white} />}
                onPress={() => router.push(`/certificate/${lesson.id}`)}
                style={styles.resultButton}
              />
              
              <Button
                title="Continue Learning"
                variant="outline"
                onPress={() => router.push('/learn')}
                style={[styles.resultButton, { marginTop: Layout.spacing.md }]}
              />
            </>
          ) : (
            <>
              <Button
                title="Try Again"
                variant="primary"
                onPress={handleRetryAssessment}
                style={styles.resultButton}
              />
              
              <Button
                title="Review Lesson"
                variant="outline"
                onPress={() => router.push(`/lesson/${lesson.id}`)}
                style={[styles.resultButton, { marginTop: Layout.spacing.md }]}
              />
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[category.color, category.color + '80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={Colors.white} />
          </TouchableOpacity>
          
          <Text variant="body" weight="medium" color={Colors.white} style={{ opacity: 0.9 }}>
            {category.name}
          </Text>
          <Text variant="heading2" weight="bold" color={Colors.white} style={styles.assessmentTitle}>
            Assessment
          </Text>
          <Text variant="body" color={Colors.white} style={styles.lessonTitle}>
            {lesson.title}
          </Text>
        </LinearGradient>

        {!quizCompleted ? (
          <View style={styles.content}>
            <Card variant="elevated" style={styles.progressCard}>
              <View style={styles.progressContainer}>
                <Text variant="body" weight="medium">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </Text>
                <Text variant="body" color={Colors.gray[500]}>
                  {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}% Complete
                </Text>
              </View>
              
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`,
                        backgroundColor: category.color 
                      }
                    ]} 
                  />
                </View>
              </View>
            </Card>
            
            <Card variant="elevated" style={styles.questionCard}>
              {renderQuestion()}
            </Card>
            
            <View style={styles.navigationContainer}>
              <Button
                title="Previous"
                variant="outline"
                onPress={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                style={[
                  styles.navigationButton,
                  currentQuestionIndex === 0 && styles.disabledButton
                ]}
              />
              
              <Button
                title={currentQuestionIndex === totalQuestions - 1 ? "Finish" : "Next"}
                variant="primary"
                rightIcon={currentQuestionIndex === totalQuestions - 1 ? undefined : <ChevronRight size={18} color={Colors.white} />}
                onPress={handleNextQuestion}
                disabled={!answers[currentQuestion.id]}
                style={[
                  styles.navigationButton,
                  !answers[currentQuestion.id] && styles.disabledButton
                ]}
              />
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            <Card variant="elevated" style={styles.resultsCard}>
              {renderResults()}
            </Card>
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
  header: {
    paddingTop: 60,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  assessmentTitle: {
    marginBottom: 4,
  },
  lessonTitle: {
    opacity: 0.9,
  },
  content: {
    marginTop: -20,
    paddingHorizontal: Layout.spacing.lg,
    paddingBottom: Layout.spacing.lg,
  },
  progressCard: {
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Layout.spacing.sm,
  },
  progressBarContainer: {
    width: '100%',
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.gray[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  questionCard: {
    padding: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  questionContainer: {
    width: '100%',
  },
  questionText: {
    marginBottom: Layout.spacing.lg,
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    width: '100%',
    padding: Layout.spacing.md,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.md,
  },
  selectedOptionButton: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navigationButton: {
    width: '48%',
  },
  disabledButton: {
    opacity: 0.5,
  },
  resultsCard: {
    padding: Layout.spacing.lg,
  },
  resultsContainer: {
    alignItems: 'center',
  },
  scoreContainer: {
    marginBottom: Layout.spacing.lg,
    alignItems: 'center',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  passedScoreCircle: {
    backgroundColor: Colors.accent[500],
  },
  failedScoreCircle: {
    backgroundColor: Colors.error[500],
  },
  resultTitle: {
    marginBottom: Layout.spacing.sm,
  },
  resultMessage: {
    marginBottom: Layout.spacing.lg,
  },
  resultsSummary: {
    width: '100%',
    backgroundColor: Colors.gray[100],
    borderRadius: Layout.borderRadius.md,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultButtons: {
    width: '100%',
  },
  resultButton: {
    width: '100%',
  },
  footer: {
    height: 40,
  },
});