import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { PROJECTS } from '../data';

interface ProjectsScreenProps {
  onOpenJoin: () => void;
}

export const ProjectsScreen: React.FC<ProjectsScreenProps> = ({ onOpenJoin }) => {
  const handleOpenUrl = async (url?: string) => {
    if (!url || url === '#') {
      Alert.alert('Information', 'Repository link will be made public upon release.');
      return;
    }
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Unable to open link', url);
      }
    } catch {
      Alert.alert('Error', 'Could not open URL');
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.category}>STUDENT INNOVATION</Text>
        <Text style={styles.title}>Society Projects</Text>
        <Text style={styles.subtitle}>
          Discover open-source applications and technology platforms built by UNZA students and society members.
        </Text>
      </View>

      {/* Projects List */}
      {PROJECTS.map((project) => {
        const isCompleted = project.status === 'Completed';

        return (
          <View key={project.id} style={styles.projectCard}>
            <View style={styles.cardHeader}>
              <View style={styles.iconBadge}>
                <Ionicons name="cube-outline" size={20} color={Colors.primary} />
              </View>
              <View
                style={[
                  styles.statusBadge,
                  isCompleted ? styles.statusCompleted : styles.statusInProgress,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    isCompleted ? styles.statusTextCompleted : styles.statusTextInProgress,
                  ]}
                >
                  {project.status}
                </Text>
              </View>
            </View>

            <Text style={styles.projectTitle}>{project.title}</Text>
            <Text style={styles.projectDescription}>{project.description}</Text>

            {/* Tags */}
            <View style={styles.tagsContainer}>
              {project.tags.map((tag, idx) => (
                <View key={idx} style={styles.tagBadge}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>

            {/* Links / Buttons */}
            <View style={styles.actionsRow}>
              {project.demoUrl && (
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => handleOpenUrl(project.demoUrl)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="globe-outline" size={14} color={Colors.primaryLight} />
                  <Text style={styles.actionBtnText}>Live Demo</Text>
                </TouchableOpacity>
              )}
              {project.githubUrl && (
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => handleOpenUrl(project.githubUrl)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="logo-github" size={14} color={Colors.textMutedDark} />
                  <Text style={styles.actionBtnText}>GitHub</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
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
  projectCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.badgeBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  statusCompleted: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  statusInProgress: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextCompleted: {
    color: Colors.success,
  },
  statusTextInProgress: {
    color: Colors.warning,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 6,
  },
  projectDescription: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  tagBadge: {
    backgroundColor: Colors.cardDarkElevated,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    color: Colors.textMutedDark,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
    paddingTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.cardDarkElevated,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textDark,
  },
});
