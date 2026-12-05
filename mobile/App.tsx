import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from './src/theme';
import { HomeScreen } from './src/screens/HomeScreen';
import { DashboardScreen, MobileUser } from './src/screens/DashboardScreen';
import { EventsScreen } from './src/screens/EventsScreen';
import { PastPapersScreen } from './src/screens/PastPapersScreen';
import { JoinModal } from './src/screens/JoinModal';
import { EventDetailModal } from './src/screens/EventDetailModal';
import { EventItem } from './src/data';

export type TabType = 'home' | 'dashboard' | 'past-papers' | 'events';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [currentUser, setCurrentUser] = useState<MobileUser | null>(null);

  const tabs: {
    key: TabType;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    activeIcon: keyof typeof Ionicons.glyphMap;
  }[] = [
    { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
    { key: 'dashboard', label: 'Dashboard', icon: 'grid-outline', activeIcon: 'grid' },
    { key: 'past-papers', label: 'Past Papers', icon: 'document-text-outline', activeIcon: 'document-text' },
    { key: 'events', label: 'Events', icon: 'calendar-outline', activeIcon: 'calendar' },
  ];

  const handleLoginSuccess = (user: MobileUser) => {
    setCurrentUser(user);
    setLoginModalVisible(false);
    // Direct user straight to dashboard
    setActiveTab('dashboard');
  };

  const handleOpenLoginOrDashboard = () => {
    if (currentUser) {
      setActiveTab('dashboard');
    } else {
      setLoginModalVisible(true);
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            isLoggedIn={currentUser !== null}
            onOpenJoin={handleOpenLoginOrDashboard}
            onNavigateTab={(tab) => setActiveTab(tab as TabType)}
            onSelectEvent={(event) => setSelectedEvent(event)}
          />
        );
      case 'dashboard':
        return (
          <DashboardScreen
            user={
              currentUser || {
                fullName: 'UNZA CS Student',
                studentId: '2024-CS-0412',
                email: 'student@cs.unza.zm',
              }
            }
            onNavigateTab={(tab) => setActiveTab(tab as TabType)}
            onLogout={() => {
              setCurrentUser(null);
              setActiveTab('home');
            }}
            onOpenLogin={() => setLoginModalVisible(true)}
          />
        );
      case 'past-papers':
        return <PastPapersScreen onOpenJoin={handleOpenLoginOrDashboard} />;
      case 'events':
        return (
          <EventsScreen
            onSelectEvent={(event) => setSelectedEvent(event)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <ExpoStatusBar style="light" />

        {/* Top Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerLeft}
            onPress={() => setActiveTab('home')}
            activeOpacity={0.8}
          >
            <Image
              source={require('./assets/icon.png')}
              style={[styles.logo, { borderRadius: 8 }]}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.brandTitle}>UNZA CS Society</Text>
              <Text style={styles.brandSubtitle}>Empowering Tech Minds</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerJoinBtn}
            onPress={handleOpenLoginOrDashboard}
            activeOpacity={0.8}
          >
            <Text style={styles.headerJoinText}>
              {currentUser ? 'Dashboard' : 'Login'}
            </Text>
            <Ionicons
              name={currentUser ? 'grid-outline' : 'log-in-outline'}
              size={14}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* Main Content Area */}
        <View style={styles.content}>{renderScreen()}</View>

        {/* Bottom Navigation Tab Bar */}
        <View style={styles.bottomNav}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.navItem}
                onPress={() => setActiveTab(tab.key)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconWrapper, isActive && styles.iconWrapperActive]}>
                  <Ionicons
                    name={isActive ? tab.activeIcon : tab.icon}
                    size={20}
                    color={isActive ? Colors.primaryLight : Colors.textMutedDark}
                  />
                </View>
                <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Student Portal Login / Registration Modal */}
        <JoinModal
          visible={loginModalVisible}
          onClose={() => setLoginModalVisible(false)}
          onLoginSuccess={handleLoginSuccess}
        />

        {/* Event Details Modal */}
        <EventDetailModal
          event={selectedEvent}
          visible={selectedEvent !== null}
          onClose={() => setSelectedEvent(null)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bgDark,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderDark,
    backgroundColor: Colors.cardDark,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 34,
    height: 34,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textDark,
    letterSpacing: 0.3,
  },
  brandSubtitle: {
    fontSize: 11,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  headerJoinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  headerJoinText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: Colors.cardDark,
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
    paddingVertical: 6,
    paddingBottom: Platform.OS === 'ios' ? 14 : 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  iconWrapper: {
    padding: 4,
    borderRadius: 12,
  },
  iconWrapperActive: {
    backgroundColor: Colors.badgeBg,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMutedDark,
    marginTop: 2,
  },
  navLabelActive: {
    color: Colors.primaryLight,
    fontWeight: '700',
  },
});
