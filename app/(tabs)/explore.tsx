import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Filter, BookOpen, Lightbulb, Target, TrendingUp } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { CategoryCard } from '@/components/learning/CategoryCard';
import { useLessonsStore } from '@/stores/lessonsStore';

export default function ExploreScreen() {
  const router = useRouter();
  const { categories } = useLessonsStore();
  const [searchQuery, setSearchQuery] = useState('');

  const featuredSections = [
    {
      id: 'trending',
      title: 'Trending Topics',
      icon: <TrendingUp size={24} color={Colors.primary[500]} />,
      bgColor: Colors.primary[50],
      keywords: ['Credit', 'Investing', 'Online Safety']
    },
    {
      id: 'beginner',
      title: 'Start Here',
      icon: <Lightbulb size={24} color={Colors.warning[500]} />,
      bgColor: Colors.warning[50],
      keywords: ['Banking Basics', 'Budgeting', 'Saving']
    },
    {
      id: 'goals',
      title: 'Financial Goals',
      icon: <Target size={24} color={Colors.secondary[500]} />,
      bgColor: Colors.secondary[50],
      keywords: ['Home Buying', 'Retirement', 'Debt Reduction']
    }
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Explore
          </Text>
          <Text variant="body" color={Colors.gray[600]}>
            Discover financial literacy topics
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Search size={20} color={Colors.gray[500]} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for topics, lessons..."
              placeholderTextColor={Colors.gray[400]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.featuredSectionsContainer}>
          {featuredSections.map((section) => (
            <TouchableOpacity 
              key={section.id}
              style={styles.featuredSectionCard}
              onPress={() => router.push('/explore')}
            >
              <View style={[styles.featuredIconContainer, { backgroundColor: section.bgColor }]}>
                {section.icon}
              </View>
              <View style={styles.featuredSectionContent}>
                <Text variant="subheading" weight="semibold" style={styles.featuredSectionTitle}>
                  {section.title}
                </Text>
                <View style={styles.keywordsContainer}>
                  {section.keywords.map((keyword, index) => (
                    <View key={index} style={styles.keywordBadge}>
                      <Text variant="caption" color={Colors.gray[700]}>
                        {keyword}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionContainer}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            All Categories
          </Text>
          
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryGridItem}>
                <CategoryCard
                  category={category}
                  onPress={() => router.push(`/category/${category.id}`)}
                  style={{ height: 160 }}
                />
              </View>
            ))}
          </View>
        </View>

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
    paddingBottom: Layout.spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Layout.borderRadius.md,
    paddingHorizontal: Layout.spacing.md,
    marginRight: Layout.spacing.sm,
    height: 44,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: Layout.spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: Colors.text.primary,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featuredSectionsContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  featuredSectionCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featuredIconContainer: {
    width: 48,
    height: 48,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  featuredSectionContent: {
    flex: 1,
  },
  featuredSectionTitle: {
    marginBottom: 8,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keywordBadge: {
    backgroundColor: Colors.gray[200],
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Layout.borderRadius.sm,
    marginRight: 8,
    marginBottom: 4,
  },
  sectionContainer: {
    paddingHorizontal: Layout.spacing.lg,
  },
  sectionTitle: {
    marginBottom: Layout.spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryGridItem: {
    width: '48%',
    marginBottom: Layout.spacing.md,
  },
  footer: {
    height: 40,
  },
});