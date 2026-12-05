import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { EventItem } from '../data';

interface EventDetailModalProps {
  event: EventItem | null;
  visible: boolean;
  onClose: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  visible,
  onClose,
}) => {
  if (!event) return null;

  const isUpcoming = event.type === 'upcoming';

  const handleShare = () => {
    Alert.alert('Share Event', `Share link for "${event.title}" copied to clipboard!`);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={Colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} style={styles.closeBtn}>
            <Ionicons name="share-social-outline" size={22} color={Colors.primaryLight} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.badgeRow}>
            <View
              style={[
                styles.typeBadge,
                isUpcoming ? styles.typeUpcoming : styles.typePast,
              ]}
            >
              <Text
                style={[
                  styles.typeBadgeText,
                  isUpcoming ? styles.typeBadgeTextUpcoming : styles.typeBadgeTextPast,
                ]}
              >
                {isUpcoming ? 'UPCOMING EVENT' : 'PAST EVENT'}
              </Text>
            </View>
            <Text style={styles.dateText}>{event.date}</Text>
          </View>

          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.description}>{event.description}</Text>

          {/* Details Box */}
          <View style={styles.detailsBox}>
            <View style={styles.detailItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="time" size={18} color={Colors.accent} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>{event.time}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="location" size={18} color={Colors.primaryLight} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>Venue</Text>
                <Text style={styles.detailValue}>{event.location}</Text>
              </View>
            </View>

            {event.attendees && (
              <View style={styles.detailItem}>
                <View style={styles.iconCircle}>
                  <Ionicons name="people" size={18} color={Colors.success} />
                </View>
                <View>
                  <Text style={styles.detailLabel}>Capacity</Text>
                  <Text style={styles.detailValue}>
                    {event.attendees} Registered of {event.capacity} seats
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* Speakers */}
          {event.speakers && event.speakers.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Featured Speakers & Facilitators</Text>
              {event.speakers.map((speaker, index) => (
                <View key={index} style={styles.speakerRow}>
                  <View style={styles.speakerDot} />
                  <Text style={styles.speakerName}>{speaker}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Tags */}
          {event.tags && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Categories</Text>
              <View style={styles.tagsRow}>
                {event.tags.map((tag, idx) => (
                  <View key={idx} style={styles.tagBadge}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderDark,
  },
  closeBtn: {
    padding: 4,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  typeUpcoming: {
    backgroundColor: Colors.badgeBg,
  },
  typePast: {
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  typeBadgeTextUpcoming: {
    color: Colors.primaryLight,
  },
  typeBadgeTextPast: {
    color: Colors.textMutedDark,
  },
  dateText: {
    color: Colors.accent,
    fontWeight: '700',
    fontSize: 13,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textDark,
    marginBottom: 10,
    lineHeight: 30,
  },
  description: {
    fontSize: 14,
    color: Colors.textMutedDark,
    lineHeight: 22,
    marginBottom: 20,
  },
  detailsBox: {
    backgroundColor: Colors.cardDark,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    gap: 16,
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.cardDarkElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: Colors.textMutedDark,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
    color: Colors.textDark,
    fontWeight: '700',
    marginTop: 2,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 10,
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  speakerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryLight,
  },
  speakerName: {
    fontSize: 13,
    color: Colors.textDark,
    fontWeight: '600',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    backgroundColor: Colors.cardDark,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  tagText: {
    fontSize: 12,
    color: Colors.textMutedDark,
  },
});
