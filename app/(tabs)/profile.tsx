import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Bell, CreditCard, Shield, CircleHelp as HelpCircle, LogOut, ChevronRight, Moon, Award, TrendingUp, ChartBar as BarChart } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { useProgressStore } from '@/stores/progressStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { 
    overallProgress, 
    lessonsCompleted, 
    assessmentsCompleted, 
    streakDays, 
    certificates 
  } = useProgressStore();
  
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [downloadOnWifi, setDownloadOnWifi] = useState(true);
  
  const userProfile = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    photoUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100'
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="heading2" weight="bold">
            Profile
          </Text>
        </View>
        
        <Card variant="elevated" style={styles.profileCard}>
          <View style={styles.profileContent}>
            <Image
              source={{ uri: userProfile.photoUrl }}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text variant="subheading" weight="semibold">
                {userProfile.name}
              </Text>
              <Text variant="bodySmall" color={Colors.gray[500]}>
                {userProfile.email}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text variant="bodySmall" color={Colors.primary[500]} weight="medium">
              Edit Profile
            </Text>
          </TouchableOpacity>
        </Card>
        
        <View style={styles.statsContainer}>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Award size={24} color={Colors.primary[500]} />
              <Text variant="heading3" weight="bold" style={styles.statValue}>
                {assessmentsCompleted}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Certificates
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <BarChart size={24} color={Colors.secondary[500]} />
              <Text variant="heading3" weight="bold" style={styles.statValue}>
                {lessonsCompleted}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Lessons
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <TrendingUp size={24} color={Colors.accent[500]} />
              <Text variant="heading3" weight="bold" style={styles.statValue}>
                {streakDays}
              </Text>
              <Text variant="caption" color={Colors.gray[500]}>
                Day Streak
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.settingsSection}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Settings
          </Text>
          
          <Card variant="elevated" style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Bell size={20} color={Colors.warning[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Notifications
                </Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
                thumbColor={notifications ? Colors.primary[500] : Colors.gray[500]}
              />
            </View>
            
            <View style={styles.settingsItemDivider} />
            
            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Moon size={20} color={Colors.info[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Dark Mode
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
                thumbColor={darkMode ? Colors.primary[500] : Colors.gray[500]}
              />
            </View>
            
            <View style={styles.settingsItemDivider} />
            
            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Shield size={20} color={Colors.accent[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Download on Wi-Fi only
                </Text>
              </View>
              <Switch
                value={downloadOnWifi}
                onValueChange={setDownloadOnWifi}
                trackColor={{ false: Colors.gray[300], true: Colors.primary[100] }}
                thumbColor={downloadOnWifi ? Colors.primary[500] : Colors.gray[500]}
              />
            </View>
          </Card>
        </View>
        
        <View style={styles.settingsSection}>
          <Text variant="subheading" weight="semibold" style={styles.sectionTitle}>
            Account
          </Text>
          
          <Card variant="elevated" style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingButton}>
              <View style={styles.settingLabel}>
                <User size={20} color={Colors.primary[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Account Information
                </Text>
              </View>
              <ChevronRight size={20} color={Colors.gray[500]} />
            </TouchableOpacity>
            
            <View style={styles.settingsItemDivider} />
            
            <TouchableOpacity style={styles.settingButton}>
              <View style={styles.settingLabel}>
                <CreditCard size={20} color={Colors.secondary[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Subscription
                </Text>
              </View>
              <ChevronRight size={20} color={Colors.gray[500]} />
            </TouchableOpacity>
            
            <View style={styles.settingsItemDivider} />
            
            <TouchableOpacity style={styles.settingButton}>
              <View style={styles.settingLabel}>
                <HelpCircle size={20} color={Colors.info[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium">
                  Help & Support
                </Text>
              </View>
              <ChevronRight size={20} color={Colors.gray[500]} />
            </TouchableOpacity>
            
            <View style={styles.settingsItemDivider} />
            
            <TouchableOpacity style={styles.settingButton}>
              <View style={styles.settingLabel}>
                <LogOut size={20} color={Colors.error[500]} style={styles.settingIcon} />
                <Text variant="body" weight="medium" color={Colors.error[500]}>
                  Log Out
                </Text>
              </View>
              <ChevronRight size={20} color={Colors.gray[500]} />
            </TouchableOpacity>
          </Card>
        </View>
        
        <View style={styles.footer}>
          <Text variant="caption" color={Colors.gray[500]} align="center">
            MoneyWise v1.0.0
          </Text>
          <Text variant="caption" color={Colors.gray[400]} align="center" style={styles.copyright}>
            © 2025 MoneyWise. All rights reserved.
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
  statsContainer: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
    width: '33%',
  },
  statValue: {
    marginVertical: 4,
  },
  settingsSection: {
    marginBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  settingsCard: {
    marginHorizontal: Layout.spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Layout.spacing.md,
  },
  settingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Layout.spacing.md,
  },
  settingLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: Layout.spacing.md,
  },
  settingsItemDivider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginHorizontal: Layout.spacing.md,
  },
  footer: {
    marginBottom: 40,
    paddingTop: Layout.spacing.lg,
  },
  copyright: {
    marginTop: 4,
  },
});