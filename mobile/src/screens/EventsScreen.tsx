import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { EVENTS, EventItem } from '../data';

interface EventsScreenProps {
  onSelectEvent: (event: EventItem) => void;
}

export const EventsScreen: React.FC<EventsScreenProps> = ({ onSelectEvent }) => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);

  const filteredEvents = EVENTS.filter((event) => {
    if (filter === 'all') return true;
    return event.type === filter;
  });

  const handleRsvp = (eventId: string, eventTitle: string) => {
    if (rsvpedEvents.includes(eventId)) {
      setRsvpedEvents(rsvpedEvents.filter((id) => id !== eventId));
      Alert.alert('RSVP Cancelled', `You have cancelled your RSVP for "${eventTitle}".`);
    } else {
      setRsvpedEvents([...rsvpedEvents, eventId]);
      Alert.alert('RSVP Confirmed! 🎉', `You are registered for "${eventTitle}". See you there!`);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.category}>CALENDAR & WORKSHOPS</Text>
        <Text style={styles.title}>Society Events</Text>
        <Text style={styles.subtitle}>
          Join hackathons, technical sessions, and meetups organized for UNZA computer science students.
        </Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {(['all', 'upcoming', 'past'] as const).map((tab) => {
          const isActive = filter === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.filterButton, isActive && styles.filterButtonActive]}
              onPress={() => setFilter(tab)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.filterTextActive,
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Events List */}
      {filteredEvents.map((event) => {
        const isUpcoming = event.type === 'upcoming';
        const hasRsvped = rsvpedEvents.includes(event.id);

        return (
          <TouchableOpacity
            key={event.id}
            style={styles.card}
            onPress={() => onSelectEvent(event)}
            activeOpacity={0.9}
          >
            <View style={styles.cardTopRow}>
              <View
                style={[
                  styles.typeBadge,
                  isUpcoming ? styles.typeUpcoming : styles.typePast,
                ]}
              >
                <Text
                  style={[
                    styles.typeText,
                    isUpcoming ? styles.typeTextUpcoming : styles.typeTextPast,
                  ]}
                >
                  {isUpcoming ? 'UPCOMING' : 'PAST EVENT'}
                </Text>
              </View>
              <Text style={styles.dateText}>{event.date}</Text>
            </View>

            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventDescription}>{event.description}</Text>

            {/* Tags */}
            {event.tags && (
              <View style={styles.tagsRow}>
                {event.tags.map((tag, idx) => (
                  <View key={idx} style={styles.tagBadge}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Meta details */}
            <View style={styles.detailsContainer}>
              <View style={styles.detailRow}>
                <Ionicons name="time-outline" size={15} color={Colors.accent} />
                <Text style={styles.detailText}>{event.time}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={15} color={Colors.accent} />
                <Text style={styles.detailText}>{event.location}</Text>
              </View>
              {event.attendees && (
                <View style={styles.detailRow}>
                  <Ionicons name="people-outline" size={15} color={Colors.accent} />
                  <Text style={styles.detailText}>
                    {event.attendees} / {event.capacity} attending
                  </Text>
                </View>
              )}
            </View>

            {/* Action Bar */}
            {isUpcoming && (
              <TouchableOpacity
                style={[
                  styles.rsvpButton,
                  hasRsvped && styles.rsvpButtonActive,
                ]}
                onPress={() => handleRsvp(event.id, event.title)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={hasRsvped ? 'checkmark-circle' : 'ticket-outline'}
                  size={16}
                  color={hasRsvped ? '#FFFFFF' : Colors.primaryLight}
                />
                <Text
                  style={[
                    styles.rsvpButtonText,
                    hasRsvped && styles.rsvpButtonTextActive,
                  ]}
                >
                  {hasRsvped ? 'RSVP Confirmed' : 'RSVP for Event'}
                </Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        );
      })}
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
    marginBottom: 16,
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
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textMutedDark,
    lineHeight: 20,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.cardDark,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMutedDark,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  card: {
    backgroundColor: Colors.cardDark,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  typeBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  typeUpcoming: {
    backgroundColor: Colors.badgeBg,
  },
  typePast: {
    backgroundColor: 'rgba(148, 163, 184, 0.15)',
  },
  typeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  typeTextUpcoming: {
    color: Colors.primaryLight,
  },
  typeTextPast: {
    color: Colors.textMutedDark,
  },
  dateText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 6,
  },
  eventDescription: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
    marginBottom: 12,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  tagBadge: {
    backgroundColor: Colors.cardDarkElevated,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    color: Colors.textMutedDark,
  },
  detailsContainer: {
    backgroundColor: Colors.cardDarkElevated,
    borderRadius: 10,
    padding: 10,
    gap: 6,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 12,
    color: Colors.textDark,
  },
  rsvpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 10,
    gap: 6,
  },
  rsvpButtonActive: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  rsvpButtonText: {
    color: Colors.primaryLight,
    fontWeight: '700',
    fontSize: 13,
  },
  rsvpButtonTextActive: {
    color: '#FFFFFF',
  },
});
