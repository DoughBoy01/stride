import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Star, Users, Zap } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useSubscriptionStore } from '@/stores/subscriptionStore';

export default function SubscriptionScreen() {
  const router = useRouter();
  const { fetchSubscription, subscription, updateSubscription } = useSubscriptionStore();
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'family'>(
    subscription?.plan || 'basic'
  );
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    fetchSubscription('1'); // Use user ID in a real app
  }, [fetchSubscription]);
  
  useEffect(() => {
    if (subscription) {
      setSelectedPlan(subscription.plan);
    }
  }, [subscription]);
  
  const handleUpdateSubscription = async () => {
    if (selectedPlan === subscription?.plan) {
      router.back();
      return;
    }
    
    setLoading(true);
    await updateSubscription(selectedPlan);
    setLoading(false);
    router.back();
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  const renderPlanCard = (
    plan: 'basic' | 'premium' | 'family',
    title: string,
    price: string,
    features: string[],
    icon: React.ReactNode,
    color: string
  ) => {
    const isSelected = selectedPlan === plan;
    const isCurrentPlan = subscription?.plan === plan;
    
    return (
      <TouchableOpacity
        style={[
          styles.planCard,
          isSelected && styles.selectedPlanCard,
          { borderColor: isSelected ? color : Colors.gray[200] },
        ]}
        onPress={() => setSelectedPlan(plan)}
      >
        <View style={[styles.planIconContainer, { backgroundColor: color + '20' }]}>
          {icon}
        </View>
        
        <View style={styles.planContent}>
          <View style={styles.planHeader}>
            <Text variant="subheading" weight="semibold">
              {title}
            </Text>
            {isCurrentPlan && (
              <View style={styles.currentPlanBadge}>
                <Text variant="caption" weight="medium" color={Colors.accent[500]}>
                  Current
                </Text>
              </View>
            )}
          </View>
          
          <Text variant="heading3" weight="bold" color={color} style={styles.planPrice}>
            {price}
          </Text>
          <Text variant="caption" color={Colors.gray[500]} style={styles.pricePeriod}>
            per month
          </Text>
          
          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Check size={16} color={color} style={styles.featureIcon} />
                <Text variant="bodySmall" color={Colors.text.secondary}>
                  {feature}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  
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
            Subscription
          </Text>
          <Text variant="body" color={Colors.text.secondary} style={styles.subtitle}>
            Choose the plan that works for you
          </Text>
        </View>
        
        {subscription && (
          <Card variant="default" style={styles.currentSubscriptionCard}>
            <Text variant="subheading" weight="semibold" style={styles.currentSubscriptionTitle}>
              Current Subscription
            </Text>
            <View style={styles.subscriptionDetails}>
              <View style={styles.subscriptionDetail}>
                <Text variant="caption" color={Colors.gray[500]}>
                  Plan
                </Text>
                <Text variant="body" weight="medium">
                  {subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)}
                </Text>
              </View>
              <View style={styles.subscriptionDetail}>
                <Text variant="caption" color={Colors.gray[500]}>
                  Status
                </Text>
                <View style={[styles.statusBadge, {
                  backgroundColor: subscription.status === 'active' ? Colors.accent[50] : Colors.warning[50]
                }]}>
                  <Text
                    variant="caption"
                    weight="medium"
                    color={subscription.status === 'active' ? Colors.accent[500] : Colors.warning[500]}
                  >
                    {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                  </Text>
                </View>
              </View>
              <View style={styles.subscriptionDetail}>
                <Text variant="caption" color={Colors.gray[500]}>
                  Renewal Date
                </Text>
                <Text variant="body" weight="medium">
                  {formatDate(subscription.endDate)}
                </Text>
              </View>
              <View style={styles.subscriptionDetail}>
                <Text variant="caption" color={Colors.gray[500]}>
                  Auto-Renew
                </Text>
                <Text variant="body" weight="medium">
                  {subscription.autoRenew ? 'Yes' : 'No'}
                </Text>
              </View>
            </View>
          </Card>
        )}
        
        <View style={styles.plansContainer}>
          {renderPlanCard(
            'basic',
            'Basic',
            '$4.99',
            [
              'Limited subjects',
              'Standard content',
              'Daily lessons',
              'Basic analytics',
            ],
            <Zap size={24} color={Colors.info[500]} />,
            Colors.info[500]
          )}
          
          {renderPlanCard(
            'premium',
            'Premium',
            '$9.99',
            [
              'All subjects',
              'Advanced personalization',
              'Custom schedules',
              'Detailed analytics',
              'Priority support',
            ],
            <Star size={24} color={Colors.secondary[500]} />,
            Colors.secondary[500]
          )}
          
          {renderPlanCard(
            'family',
            'Family',
            '$19.99',
            [
              'Up to 5 child accounts',
              'All Premium features',
              'Family progress tracking',
              'Shared calendar',
              'Parental controls',
            ],
            <Users size={24} color={Colors.primary[500]} />,
            Colors.primary[500]
          )}
        </View>
        
        <Button
          title={selectedPlan === subscription?.plan ? 'Back' : 'Update Subscription'}
          variant="primary"
          size="lg"
          isLoading={loading}
          onPress={handleUpdateSubscription}
          style={styles.updateButton}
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
  currentSubscriptionCard: {
    marginHorizontal: Layout.spacing.lg,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  currentSubscriptionTitle: {
    marginBottom: Layout.spacing.md,
  },
  subscriptionDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  subscriptionDetail: {
    width: '50%',
    paddingVertical: Layout.spacing.sm,
    paddingRight: Layout.spacing.md,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 4,
    borderRadius: Layout.borderRadius.sm,
  },
  plansContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  planCard: {
    flexDirection: 'row',
    padding: Layout.spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Layout.borderRadius.lg,
    borderWidth: 2,
    marginBottom: Layout.spacing.md,
  },
  selectedPlanCard: {
    borderWidth: 2,
  },
  planIconContainer: {
    width: 50,
    height: 50,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  planContent: {
    flex: 1,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.xs,
  },
  currentPlanBadge: {
    backgroundColor: Colors.accent[50],
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 2,
    borderRadius: Layout.borderRadius.sm,
  },
  planPrice: {
    marginBottom: 2,
  },
  pricePeriod: {
    marginBottom: Layout.spacing.sm,
  },
  featuresList: {
    marginTop: Layout.spacing.xs,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  featureIcon: {
    marginRight: 8,
  },
  updateButton: {
    marginHorizontal: Layout.spacing.lg,
    marginBottom: 40,
  },
});