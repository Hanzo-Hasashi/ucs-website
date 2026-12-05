import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { FEATURES, EVENTS, FAQS, EventItem } from '../data';

interface HomeScreenProps {
  isLoggedIn?: boolean;
  onOpenJoin: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectEvent: (event: EventItem) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  isLoggedIn,
  onOpenJoin,
  onNavigateTab,
  onSelectEvent,
}) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const upcomingEvents = EVENTS.filter((e) => e.type === 'upcoming');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View style={styles.heroCard}>
        <View style={styles.heroLogoRow}>
          <Image
            source={require('../../assets/icon.png')}
            style={[styles.heroLogo, { borderRadius: 12 }]}
            resizeMode="contain"
          />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>University of Zambia</Text>
          </View>
        </View>

        <Text style={styles.heroPreTitle}>Welcome to</Text>
        <Text style={styles.heroTitle}>UNZA Computer Society</Text>
        <Text style={styles.heroSubtitle}>
          Empowering students to innovate, collaborate, and excel in the world
          of technology. Join us in shaping the future of computing.
        </Text>

        <View style={styles.heroButtonsRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onOpenJoin}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              {isLoggedIn ? 'Dashboard' : 'Login'}
            </Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => onNavigateTab('past-papers')}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>Past Papers</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Features Grid */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionCategory}>WHY JOIN UCS</Text>
        <Text style={styles.sectionTitle}>What We Offer</Text>
      </View>

      <View style={styles.featuresGrid}>
        {FEATURES.map((item) => (
          <View key={item.id} style={styles.featureCard}>
            <View style={styles.featureIconContainer}>
              <Ionicons
                name={item.icon as keyof typeof Ionicons.glyphMap}
                size={22}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.featureTitle}>{item.title}</Text>
            <Text style={styles.featureDescription}>{item.description}</Text>
          </View>
        ))}
      </View>

      {/* Upcoming Events Preview */}
      <View style={styles.sectionHeaderRow}>
        <View>
          <Text style={styles.sectionCategory}>STAY ENGAGED</Text>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
        </View>
        <TouchableOpacity
          onPress={() => onNavigateTab('events')}
          style={styles.seeAllButton}
        >
          <Text style={styles.seeAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={14} color={Colors.primaryLight} />
        </TouchableOpacity>
      </View>

      {upcomingEvents.map((event) => (
        <TouchableOpacity
          key={event.id}
          style={styles.eventCard}
          onPress={() => onSelectEvent(event)}
          activeOpacity={0.85}
        >
          <View style={styles.eventBadgeRow}>
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingBadgeText}>UPCOMING</Text>
            </View>
            <Text style={styles.eventDateText}>{event.date}</Text>
          </View>

          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.eventDesc} numberOfLines={2}>
            {event.description}
          </Text>

          <View style={styles.eventMetaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={Colors.textMutedDark} />
              <Text style={styles.metaText}>{event.time}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={14} color={Colors.textMutedDark} />
              <Text style={styles.metaText} numberOfLines={1}>
                {event.location}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      {/* FAQs Section */}
      <View style={[styles.sectionHeader, { marginTop: 24 }]}>
        <Text style={styles.sectionCategory}>GOT QUESTIONS?</Text>
        <Text style={styles.sectionTitle}>Frequently Asked</Text>
      </View>

      <View style={styles.faqList}>
        {FAQS.map((faq, index) => {
          const isOpen = expandedFaq === index;
          return (
            <TouchableOpacity
              key={index}
              style={styles.faqCard}
              onPress={() => toggleFaq(index)}
              activeOpacity={0.85}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={isOpen ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={Colors.primaryLight}
                />
              </View>
              {isOpen && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom CTA */}
      <View style={styles.ctaBanner}>
        <Text style={styles.ctaBannerTitle}>Ready to make your mark?</Text>
        <Text style={styles.ctaBannerSubtitle}>
          Join hundreds of UNZA tech students building the future.
        </Text>
        <TouchableOpacity
          style={styles.ctaBannerButton}
          onPress={onOpenJoin}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaBannerButtonText}>
            {isLoggedIn ? 'Go to Dashboard' : 'Login to Dashboard'}
          </Text>
        </TouchableOpacity>
      </View>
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
  heroCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 24,
  },
  heroLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heroLogo: {
    width: 52,
    height: 52,
  },
  badge: {
    backgroundColor: Colors.badgeBg,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(44, 137, 146, 0.4)',
  },
  badgeText: {
    color: Colors.primaryLight,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroPreTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.accent,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textDark,
    lineHeight: 34,
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 14,
    color: Colors.textMutedDark,
    lineHeight: 22,
    marginBottom: 20,
  },
  heroButtonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
  },
  secondaryButtonText: {
    color: Colors.primaryLight,
    fontWeight: '700',
    fontSize: 14,
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
    marginTop: 20,
  },
  sectionCategory: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textDark,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    color: Colors.primaryLight,
    fontSize: 13,
    fontWeight: '600',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  featureCard: {
    width: '48%',
    backgroundColor: Colors.cardDark,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  featureIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.badgeBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 6,
  },
  featureDescription: {
    fontSize: 12,
    color: Colors.textMutedDark,
    lineHeight: 17,
  },
  eventCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 12,
  },
  eventBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  upcomingBadge: {
    backgroundColor: Colors.badgeBg,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  upcomingBadgeText: {
    color: Colors.primaryLight,
    fontSize: 10,
    fontWeight: '800',
  },
  eventDateText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 6,
  },
  eventDesc: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 18,
    marginBottom: 12,
  },
  eventMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
    paddingTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
  },
  metaText: {
    color: Colors.textMutedDark,
    fontSize: 12,
  },
  faqList: {
    gap: 10,
    marginBottom: 24,
  },
  faqCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textDark,
    flex: 1,
  },
  faqAnswer: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
    paddingTop: 8,
  },
  ctaBanner: {
    backgroundColor: Colors.primaryDark,
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  ctaBannerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
  },
  ctaBannerSubtitle: {
    fontSize: 13,
    color: '#E0F2FE',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  ctaBannerButton: {
    backgroundColor: Colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  ctaBannerButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
