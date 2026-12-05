import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';

interface PastPaperMobile {
  id: string;
  courseCode: string;
  title: string;
  yearLevel: 1 | 2 | 3 | 4 | 'mat';
  examYear: number;
  examType: string;
  hasSolution: boolean;
  pages: number;
  fileSize: string;
  topics: string[];
}

const MOBILE_PAPERS: PastPaperMobile[] = [
  {
    id: 'csc-1110-2023',
    courseCode: 'CSC 1110',
    title: 'Intro to Computer Science & Problem Solving',
    yearLevel: 1,
    examYear: 2023,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 6,
    fileSize: '1.4 MB',
    topics: ['Python Basics', 'Algorithms', 'Number Systems', 'Recursion'],
  },
  {
    id: 'csc-1110-2024-t1',
    courseCode: 'CSC 1110',
    title: 'Intro to Computer Science Test 1',
    yearLevel: 1,
    examYear: 2024,
    examType: 'Test 1',
    hasSolution: true,
    pages: 3,
    fileSize: '840 KB',
    topics: ['Variables', 'Control Flow', 'Boolean Logic'],
  },
  {
    id: 'mat-1110-2023',
    courseCode: 'MAT 1110',
    title: 'Mathematical Methods I',
    yearLevel: 'mat',
    examYear: 2023,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 7,
    fileSize: '2.1 MB',
    topics: ['Calculus', 'Set Theory', 'Matrices', 'Induction'],
  },
  {
    id: 'csc-2014-2023',
    courseCode: 'CSC 2014',
    title: 'Data Structures & Algorithms',
    yearLevel: 2,
    examYear: 2023,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 8,
    fileSize: '1.9 MB',
    topics: ['AVL Trees', "Dijkstra's", 'Dynamic Programming', 'Hash Tables'],
  },
  {
    id: 'csc-2014-2024-t1',
    courseCode: 'CSC 2014',
    title: 'Data Structures & Algorithms Test 1',
    yearLevel: 2,
    examYear: 2024,
    examType: 'Test 1',
    hasSolution: true,
    pages: 4,
    fileSize: '920 KB',
    topics: ['Big-O Notation', 'Linked Lists', 'Stacks & Queues'],
  },
  {
    id: 'csc-2024-2023',
    courseCode: 'CSC 2024',
    title: 'Computer Systems & Architecture',
    yearLevel: 2,
    examYear: 2023,
    examType: 'Final Exam',
    hasSolution: false,
    pages: 6,
    fileSize: '1.6 MB',
    topics: ['MIPS Assembly', 'Pipelining Hazards', 'Cache Mapping'],
  },
  {
    id: 'csc-3110-2024',
    courseCode: 'CSC 3110',
    title: 'Database Management Systems',
    yearLevel: 3,
    examYear: 2024,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 7,
    fileSize: '2.3 MB',
    topics: ['Relational Algebra', 'SQL Queries', '3NF/BCNF Normalization'],
  },
  {
    id: 'csc-3220-2023',
    courseCode: 'CSC 3220',
    title: 'Operating Systems & Systems Programming',
    yearLevel: 3,
    examYear: 2023,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 6,
    fileSize: '2.0 MB',
    topics: ["Banker's Algorithm", 'Semaphores', 'Virtual Memory'],
  },
  {
    id: 'csc-4110-2024',
    courseCode: 'CSC 4110',
    title: 'Artificial Intelligence & Machine Learning',
    yearLevel: 4,
    examYear: 2024,
    examType: 'Final Exam',
    hasSolution: true,
    pages: 8,
    fileSize: '2.4 MB',
    topics: ['A* Search', 'Alpha-Beta Pruning', 'Backpropagation'],
  },
];

interface PastPapersScreenProps {
  onOpenJoin: () => void;
}

export const PastPapersScreen: React.FC<PastPapersScreenProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 1 | 2 | 3 | 4 | 'mat'>('all');
  const [downloadedPapers, setDownloadedPapers] = useState<string[]>([]);

  const filteredPapers = MOBILE_PAPERS.filter((paper) => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchCode = paper.courseCode.toLowerCase().includes(q);
      const matchTitle = paper.title.toLowerCase().includes(q);
      const matchTopic = paper.topics.some((t) => t.toLowerCase().includes(q));
      if (!matchCode && !matchTitle && !matchTopic) return false;
    }
    if (selectedLevel !== 'all' && paper.yearLevel !== selectedLevel) return false;
    return true;
  });

  const handleDownload = (paper: PastPaperMobile) => {
    if (!downloadedPapers.includes(paper.id)) {
      setDownloadedPapers([...downloadedPapers, paper.id]);
    }
    Alert.alert(
      'Download Started 📄',
      `Downloading ${paper.courseCode} (${paper.examType} ${paper.examYear}) to your offline revision folder.`
    );
  };

  const handlePreview = (paper: PastPaperMobile) => {
    Alert.alert(
      `${paper.courseCode} ${paper.examType}`,
      `Course: ${paper.title}\nYear: ${paper.examYear}\nPages: ${paper.pages} (${paper.fileSize})\nTopics: ${paper.topics.join(', ')}\n${
        paper.hasSolution ? '✓ Worked Solution Included' : 'Question Paper'
      }`
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.category}>ACADEMIC REVISION HUB</Text>
        <Text style={styles.title}>Past Papers</Text>
        <Text style={styles.subtitle}>
          Tag along with the semester flow. Access UNZA Computer Science & Math past papers, tests, and marking schemes.
        </Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={Colors.textMutedDark} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by course code or topic..."
          placeholderTextColor={Colors.textMutedDark}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={Colors.textMutedDark} />
          </TouchableOpacity>
        )}
      </View>

      {/* Year Level Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.levelTabsContainer}
      >
        {[
          { label: 'All Levels', value: 'all' },
          { label: 'Year 1', value: 1 },
          { label: 'Year 2', value: 2 },
          { label: 'Year 3', value: 3 },
          { label: 'Year 4', value: 4 },
          { label: 'MAT', value: 'mat' },
        ].map((tab) => {
          const isActive = selectedLevel === tab.value;
          return (
            <TouchableOpacity
              key={tab.label}
              style={[styles.levelTab, isActive && styles.levelTabActive]}
              onPress={() => setSelectedLevel(tab.value as any)}
              activeOpacity={0.8}
            >
              <Text style={[styles.levelTabText, isActive && styles.levelTabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Papers List */}
      <View style={styles.listContainer}>
        {filteredPapers.map((paper) => {
          const isDownloaded = downloadedPapers.includes(paper.id);
          return (
            <View key={paper.id} style={styles.paperCard}>
              <View style={styles.cardHeader}>
                <View style={styles.codeBadge}>
                  <Text style={styles.codeText}>{paper.courseCode}</Text>
                </View>
                <View style={styles.yearBadge}>
                  <Text style={styles.yearText}>{paper.examYear}</Text>
                </View>
                {paper.hasSolution && (
                  <View style={styles.solutionBadge}>
                    <Text style={styles.solutionText}>Solved ✓</Text>
                  </View>
                )}
              </View>

              <Text style={styles.paperTitle}>{paper.title}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={14} color={Colors.textMutedDark} />
                  <Text style={styles.metaText}>{paper.examType}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="document-text-outline" size={14} color={Colors.textMutedDark} />
                  <Text style={styles.metaText}>{paper.pages} pgs • {paper.fileSize}</Text>
                </View>
              </View>

              {/* Topics */}
              <View style={styles.topicsRow}>
                {paper.topics.map((topic, i) => (
                  <View key={i} style={styles.topicBadge}>
                    <Text style={styles.topicText}>{topic}</Text>
                  </View>
                ))}
              </View>

              {/* Action Buttons */}
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.previewBtn}
                  onPress={() => handlePreview(paper)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="eye-outline" size={14} color={Colors.primary} />
                  <Text style={styles.previewText}>Preview</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.downloadBtn, isDownloaded && styles.downloadBtnSuccess]}
                  onPress={() => handleDownload(paper)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={isDownloaded ? 'checkmark-circle-outline' : 'download-outline'}
                    size={14}
                    color="#FFFFFF"
                  />
                  <Text style={styles.downloadText}>
                    {isDownloaded ? 'Downloaded' : 'Download'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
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
  header: {
    marginBottom: 16,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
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
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardDark,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 14,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Colors.textDark,
  },
  levelTabsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  levelTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: Colors.cardDark,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  levelTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  levelTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMutedDark,
  },
  levelTabTextActive: {
    color: '#FFFFFF',
  },
  listContainer: {
    gap: 14,
  },
  paperCard: {
    backgroundColor: Colors.cardDark,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    padding: 16,
    gap: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  codeBadge: {
    backgroundColor: 'rgba(44, 137, 146, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  codeText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
  },
  yearBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  yearText: {
    fontSize: 11,
    color: Colors.textMutedDark,
    fontWeight: '600',
  },
  solutionBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 'auto',
  },
  solutionText: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: '700',
  },
  paperTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textDark,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textMutedDark,
  },
  topicsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  topicBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  topicText: {
    fontSize: 11,
    color: Colors.textMutedDark,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
  },
  previewBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(44, 137, 146, 0.4)',
    backgroundColor: 'transparent',
  },
  previewText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  downloadBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  downloadBtnSuccess: {
    backgroundColor: '#059669',
  },
  downloadText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
