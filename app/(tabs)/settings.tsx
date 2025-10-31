import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Bell, CreditCard, Shield, CircleHelp as HelpCircle, LogOut, ChevronRight, Moon } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/stores/authStore';
import { useSubscriptionStore } from '@/stores/subscriptionStore';
import { mockParentUser } from '@/data/mockData';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { subscription } = useSubscriptionStore();
  const [darkMode, setDarkMode] = React.useState(false);
  const [notifications, setNotifications] = React.useState(true);
  
  const handleLogout = () => {
    logout();
    router.replace('/');
  };
  
  const renderSettingItem = (
    icon: React.ReactNode,
    title: string,
    subtitle?: string,
    rightElement?: React.ReactNode,
    onPress?: () => void
  ) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={!onPress}>
      <View style={styles.settingIconContainer}>{icon}</View>
      <View style={styles.settingContent}>
        <Text variant="body" weight="medium">
          {title}
        </Text>
        {subtitle && (
          <Text variant="bodySmall" color={Colors.gray[500]}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightElement}
    </TouchableOpacity>
  );
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Settings
          </Text>
        </View>
        
        <Card variant="elevated" style={styles.profileCard}>
          <View style={styles.profileContent}>
            <Image
              source={{ uri: mockParentUser.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=250' }}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text variant="subheading" weight="semibold">
                {user?.name || 'User Name'}
              </Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                {user?.email || 'user@example.com'}
              </Text>
              <Text variant="caption" color={Colors.primary[500]} weight="medium">
                {user?.role === 'parent' ? 'Parent Account' : `Grade ${user?.grade}`}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
              Edit Profile
            </Text>
          </TouchableOpacity>
        </Card>
        
        <View style={styles.settingsSection}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Account
          </Text>
          
          {renderSettingItem(
            <User size={24} color={Colors.primary[500]} />,
            'Profile',
            'Update your personal information',
            <ChevronRight size={20} color={Colors.gray[500]} />,
            () => {}
          )}
          
          {renderSettingItem(
            <CreditCard size={24} color={Colors.secondary[500]} />,
            'Subscription',
            subscription?.plan.charAt(0).toUpperCase() + subscription?.plan.slice(1) || 'Free',
            <ChevronRight size={20} color={Colors.gray[500]} />,
            () => router.push('/subscription')
          )}
          
          {renderSettingItem(
            <Bell size={24} color={Colors.warning[500]} />,
            'Notifications',
            notifications ? 'On' : 'Off',
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
              thumbColor={notifications ? Colors.primary[500] : Colors.gray[500]}
            />
          )}
          
          {renderSettingItem(
            <Moon size={24} color={Colors.info[500]} />,
            'Dark Mode',
            darkMode ? 'On' : 'Off',
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
              thumbColor={darkMode ? Colors.primary[500] : Colors.gray[500]}
            />
          )}
        </View>
        
        <View style={styles.settingsSection}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Other
          </Text>
          
          {renderSettingItem(
            <Shield size={24} color={Colors.accent[500]} />,
            'Privacy & Security',
            'Manage your data and privacy settings',
            <ChevronRight size={20} color={Colors.gray[500]} />,
            () => {}
          )}
          
          {renderSettingItem(
            <HelpCircle size={24} color={Colors.gray[700]} />,
            'Help & Support',
            'Get help, contact support, FAQs',
            <ChevronRight size={20} color={Colors.gray[500]} />,
            () => {}
          )}
          
          {renderSettingItem(
            <LogOut size={24} color={Colors.error[500]} />,
            'Log Out',
            'Sign out of your account',
            <ChevronRight size={20} color={Colors.gray[500]} />,
            handleLogout
          )}
        </View>
        
        <View style={styles.footer}>
          <Text variant="caption" color={Colors.gray[500]} align="center">
            Rise & Learn v1.0.0
          </Text>
          <Text variant="caption" color={Colors.gray[400]} align="center" style={styles.copyright}>
            © 2025 Rise & Learn. All rights reserved.
          </Text>
        </View>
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
  profileCard: {
    marginHorizontal: Layout.spacing.lg,
    padding: Layout.spacing.md,
    marginBottom: Layout.spacing.lg,
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: Layout.spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  editProfileButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.sm,
    backgroundColor: Colors.primary[50],
  },
  settingsSection: {
    marginBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.lg,
    backgroundColor: Colors.white,
    marginBottom: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: Layout.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  footer: {
    marginBottom: 40,
    paddingTop: Layout.spacing.lg,
  },
  copyright: {
    marginTop: 4,
  },
});