import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';

interface AboutScreenProps {
  onOpenJoin: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onOpenJoin }) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.category}>ABOUT THE SOCIETY</Text>
        <Text style={styles.title}>Shaping Zambia's Tech Leaders</Text>
        <Text style={styles.subtitle}>
          Learn about our journey, mission, and the impact we're making in the tech community at the University of Zambia.
        </Text>
      </View>

      {/* History Card */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <View style={styles.iconCircle}>
            <Ionicons name="time-outline" size={20} color={Colors.primary} />
          </View>
          <Text style={styles.cardHeaderTitle}>Our History</Text>
        </View>
        <Text style={styles.paragraph}>
          The University Computer Science Society (UCS) was founded with a vision to create a thriving community for students passionate about technology, innovation, and problem-solving.
        </Text>
        <Text style={styles.paragraph}>
          Over the years, UCS has played a pivotal role in equipping students with essential skills through workshops, hackathons, mentorship programs, and networking opportunities. We bridge the gap between academia and industry.
        </Text>
        <Text style={styles.paragraph}>
          Today, UCS continues to be the hub for all things tech—welcoming members across software engineering, cybersecurity, AI, systems, and design.
        </Text>
      </View>

      {/* Mission / Vision / Values */}
      <View style={styles.pillarsContainer}>
        <View style={styles.pillarCard}>
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(255, 144, 0, 0.15)' }]}>
            <Ionicons name="compass-outline" size={20} color={Colors.accent} />
          </View>
          <Text style={styles.pillarTitle}>Our Mission</Text>
          <Text style={styles.pillarDesc}>
            To foster a vibrant community of tech enthusiasts and empower students with the knowledge and skills needed to excel in computer science and digital innovation.
          </Text>
        </View>

        <View style={styles.pillarCard}>
          <View style={[styles.iconCircle, { backgroundColor: Colors.badgeBg }]}>
            <Ionicons name="bulb-outline" size={20} color={Colors.primaryLight} />
          </View>
          <Text style={styles.pillarTitle}>Our Vision</Text>
          <Text style={styles.pillarDesc}>
            To be the leading student organization in technology learning and leadership, creating continuous opportunities for growth and excellence in Zambia.
          </Text>
        </View>

        <View style={styles.pillarCard}>
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
            <Ionicons name="shield-checkmark-outline" size={20} color={Colors.success} />
          </View>
          <Text style={styles.pillarTitle}>Our Values</Text>
          <Text style={styles.pillarDesc}>
            Innovation, collaboration, inclusivity, and continuous learning form the bedrock of our culture and society activities.
          </Text>
        </View>
      </View>

      {/* Stats Counter */}
      <View style={styles.statsCard}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>500+</Text>
          <Text style={styles.statLabel}>Active Members</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>25+</Text>
          <Text style={styles.statLabel}>Workshops / Yr</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>10+</Text>
          <Text style={styles.statLabel}>Industry Partners</Text>
        </View>
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={styles.joinBtn}
        onPress={onOpenJoin}
        activeOpacity={0.8}
      >
        <Text style={styles.joinBtnText}>Login to Dashboard</Text>
        <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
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
  header: {
    marginBottom: 20,
  },
  category: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textDark,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textMutedDark,
    lineHeight: 21,
  },
  card: {
    backgroundColor: Colors.cardDark,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  cardHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textDark,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.badgeBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paragraph: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 20,
    marginBottom: 10,
  },
  pillarsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  pillarCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  pillarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textDark,
    marginTop: 10,
    marginBottom: 6,
  },
  pillarDesc: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
  },
  statsCard: {
    backgroundColor: Colors.cardDarkElevated,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primaryLight,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMutedDark,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.borderDark,
  },
  joinBtn: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  joinBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
