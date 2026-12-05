import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';

export interface MobileUser {
  fullName: string;
  studentId: string;
  email: string;
}

interface DashboardScreenProps {
  user: MobileUser;
  onNavigateTab: (tab: 'home' | 'dashboard' | 'past-papers' | 'events') => void;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  user,
  onNavigateTab,
  onLogout,
}) => {
  const handleOpenSkillForge = async () => {
    try {
      await Linking.openURL('https://skillforge-01185.web.app/');
    } catch {
      Alert.alert('Error', 'Unable to open SkillForge learning portal.');
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Student Welcome & Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={28} color={Colors.primary} />
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.badgeRow}>
              <View style={styles.activeBadge}>
                <Ionicons name="shield-checkmark" size={12} color={Colors.primary} />
                <Text style={styles.activeBadgeText}>Active UCS Member</Text>
              </View>
            </View>
            <Text style={styles.userName}>{user.fullName}</Text>
            <Text style={styles.userSubtitle}>
              {user.studentId ? `ID: ${user.studentId}` : 'UNZA CS Student'} • {user.email}
            </Text>
          </View>
        </View>

        <View style={styles.profileMetaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Program</Text>
            <Text style={styles.metaValue}>BSc Computer Science</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Academic Year</Text>
            <Text style={styles.metaValue}>2024 / 2025</Text>
          </View>
        </View>
      </View>

      {/* Metrics Row */}
      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <View style={styles.metricIconWrap}>
            <Ionicons name="time-outline" size={18} color={Colors.primary} />
          </View>
          <Text style={styles.metricNumber}>Week 06</Text>
          <Text style={styles.metricLabel}>Mid-Term Phase</Text>
        </View>

        <TouchableOpacity
          style={styles.metricCard}
          onPress={() => onNavigateTab('past-papers')}
          activeOpacity={0.8}
        >
          <View style={[styles.metricIconWrap, { backgroundColor: 'rgba(255, 144, 0, 0.15)' }]}>
            <Ionicons name="document-text-outline" size={18} color={Colors.accent} />
          </View>
          <Text style={styles.metricNumber}>120+ Sets</Text>
          <Text style={styles.metricLabel}>Past Papers</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.metricCard}
          onPress={() => onNavigateTab('events')}
          activeOpacity={0.8}
        >
          <View style={[styles.metricIconWrap, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
            <Ionicons name="calendar-outline" size={18} color="#A855F7" />
          </View>
          <Text style={styles.metricNumber}>3 Live</Text>
          <Text style={styles.metricLabel}>Upcoming Events</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Action: Past Papers Revision */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <View>
            <View style={styles.sectionTag}>
              <Text style={styles.sectionTagText}>EXAM REVISION</Text>
            </View>
            <Text style={styles.sectionTitle}>Course Past Papers</Text>
          </View>
          <TouchableOpacity
            style={styles.viewAllBtn}
            onPress={() => onNavigateTab('past-papers')}
          >
            <Text style={styles.viewAllText}>View All</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionDescription}>
          Download authentic UNZA Department exam papers and test solutions.
        </Text>

        <View style={styles.coursesList}>
          <TouchableOpacity
            style={styles.courseItem}
            onPress={() => onNavigateTab('past-papers')}
            activeOpacity={0.7}
          >
            <View style={styles.courseBadge}>
              <Text style={styles.courseBadgeText}>CSC 2014</Text>
            </View>
            <View style={styles.courseDetails}>
              <Text style={styles.courseName}>Data Structures & Algorithms</Text>
              <Text style={styles.courseSub}>12 Papers • With Solutions</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMutedDark} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.courseItem}
            onPress={() => onNavigateTab('past-papers')}
            activeOpacity={0.7}
          >
            <View style={[styles.courseBadge, { backgroundColor: 'rgba(255, 144, 0, 0.15)' }]}>
              <Text style={[styles.courseBadgeText, { color: Colors.accent }]}>CSC 3110</Text>
            </View>
            <View style={styles.courseDetails}>
              <Text style={styles.courseName}>Database Systems (SQL)</Text>
              <Text style={styles.courseSub}>10 Papers • Midterm & Final</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMutedDark} />
          </TouchableOpacity>
        </View>
      </View>

      {/* SkillForge External Link */}
      <TouchableOpacity
        style={styles.skillForgeBanner}
        onPress={handleOpenSkillForge}
        activeOpacity={0.85}
      >
        <View style={styles.skillForgeLeft}>
          <View style={styles.skillForgeIcon}>
            <Ionicons name="code-slash" size={22} color="#FFFFFF" />
          </View>
          <View style={styles.skillForgeText}>
            <Text style={styles.skillForgeTitle}>SkillForge Coding Portal</Text>
            <Text style={styles.skillForgeSubtitle}>
              Hands-on coding challenges & tutorials
            </Text>
          </View>
        </View>
        <Ionicons name="open-outline" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Logout / Switch Account */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={onLogout}
        activeOpacity={0.8}
      >
        <Ionicons name="log-out-outline" size={18} color="#EF4444" />
        <Text style={styles.logoutButtonText}>Sign Out of Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  profileCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  activeBadgeText: {
    color: Colors.primaryLight,
    fontSize: 10,
    fontWeight: '700',
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textDark,
  },
  userSubtitle: {
    fontSize: 12,
    color: Colors.textMutedDark,
    marginTop: 2,
  },
  profileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 10,
    color: Colors.textMutedDark,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  metaValue: {
    fontSize: 12,
    color: Colors.textDark,
    fontWeight: '700',
    marginTop: 2,
  },
  metaDivider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.borderDark,
    marginHorizontal: 12,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.cardDark,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  metricIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  metricNumber: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textDark,
  },
  metricLabel: {
    fontSize: 10,
    color: Colors.textMutedDark,
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  sectionTag: {
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  sectionTagText: {
    color: Colors.primaryLight,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textDark,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  viewAllText: {
    color: Colors.primaryLight,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionDescription: {
    fontSize: 12,
    color: Colors.textMutedDark,
    lineHeight: 18,
    marginBottom: 14,
  },
  coursesList: {
    gap: 10,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardDarkElevated,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    gap: 12,
  },
  courseBadge: {
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  courseBadgeText: {
    color: Colors.primaryLight,
    fontSize: 11,
    fontWeight: '800',
  },
  courseDetails: {
    flex: 1,
  },
  courseName: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textDark,
  },
  courseSub: {
    fontSize: 11,
    color: Colors.textMutedDark,
    marginTop: 2,
  },
  skillForgeBanner: {
    backgroundColor: Colors.primary,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  skillForgeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  skillForgeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillForgeText: {
    flex: 1,
  },
  skillForgeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  skillForgeSubtitle: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    marginTop: 8,
  },
  logoutButtonText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '700',
  },
});
