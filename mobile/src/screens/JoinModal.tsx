import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme';
import { MobileUser } from './DashboardScreen';

interface JoinModalProps {
  visible: boolean;
  onClose: () => void;
  onLoginSuccess?: (user: MobileUser) => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({
  visible,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [year, setYear] = useState('2nd Year');
  const [interest, setInterest] = useState('Software Engineering');

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'];
  const interests = [
    'Software Engineering',
    'AI & Data Science',
    'Cybersecurity',
    'UI/UX Design',
    'Cloud & DevOps',
  ];

  const handleLoginSubmit = () => {
    if (!studentId.trim() || !email.trim()) {
      Alert.alert('Required Fields', 'Please enter your student computer number and email address.');
      return;
    }

    const userData: MobileUser = {
      fullName: fullName.trim() || 'UNZA CS Student',
      studentId: studentId.trim(),
      email: email.trim(),
    };

    if (onLoginSuccess) {
      onLoginSuccess(userData);
    }
    onClose();
  };

  const handleRegisterSubmit = () => {
    if (!fullName.trim() || !email.trim() || !studentId.trim()) {
      Alert.alert('Required Fields', 'Please fill in your name, student number, and email address.');
      return;
    }

    const userData: MobileUser = {
      fullName: fullName.trim(),
      studentId: studentId.trim(),
      email: email.trim(),
    };

    if (onLoginSuccess) {
      onLoginSuccess(userData);
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.topBar}>
          <Text style={styles.topBarTitle}>
            {mode === 'login' ? 'Student Portal Log In' : 'Join Society'}
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={Colors.textDark} />
          </TouchableOpacity>
        </View>

        {/* Mode Toggle Button */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'login' && styles.toggleBtnActive]}
            onPress={() => setMode('login')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="log-in-outline"
              size={16}
              color={mode === 'login' ? '#FFFFFF' : Colors.textMutedDark}
            />
            <Text
              style={[
                styles.toggleBtnText,
                mode === 'login' && styles.toggleBtnTextActive,
              ]}
            >
              Log In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'register' && styles.toggleBtnActive]}
            onPress={() => setMode('register')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="person-add-outline"
              size={16}
              color={mode === 'register' ? '#FFFFFF' : Colors.textMutedDark}
            />
            <Text
              style={[
                styles.toggleBtnText,
                mode === 'register' && styles.toggleBtnTextActive,
              ]}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {mode === 'login' ? (
            /* Login Form */
            <View>
              <Text style={styles.formIntro}>
                Enter your UNZA student credentials to directly access your dashboard, study papers, and society resources.
              </Text>

              {/* Student ID */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Student Computer Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 20240412"
                  placeholderTextColor={Colors.textMutedDark}
                  value={studentId}
                  onChangeText={setStudentId}
                  keyboardType="numeric"
                />
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Student / CS Email Address *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. student@cs.unza.zm"
                  placeholderTextColor={Colors.textMutedDark}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Optional Name for Personalization */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Your Name (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Mwelwa Tembo"
                  placeholderTextColor={Colors.textMutedDark}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleLoginSubmit}
                activeOpacity={0.8}
              >
                <Ionicons name="log-in-outline" size={20} color="#FFFFFF" />
                <Text style={styles.submitBtnText}>Log In to Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.switchModeRow}
                onPress={() => setMode('register')}
              >
                <Text style={styles.switchModeText}>
                  First time here? <Text style={styles.switchModeHighlight}>Register as a member</Text>
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            /* Register Form */
            <View>
              <Text style={styles.formIntro}>
                Fill in your student information below to become an official member and open your dashboard.
              </Text>

              {/* Full Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Chileshe Mwape"
                  placeholderTextColor={Colors.textMutedDark}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>

              {/* Student ID */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Student Computer Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 202410492"
                  placeholderTextColor={Colors.textMutedDark}
                  value={studentId}
                  onChangeText={setStudentId}
                  keyboardType="numeric"
                />
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. student@unza.zm"
                  placeholderTextColor={Colors.textMutedDark}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Year of Study */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Year of Study</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow}>
                  {years.map((item) => {
                    const isSelected = year === item;
                    return (
                      <TouchableOpacity
                        key={item}
                        style={[styles.pill, isSelected && styles.pillSelected]}
                        onPress={() => setYear(item)}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            isSelected && styles.pillTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              {/* Primary Interest */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Primary Tech Interest</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow}>
                  {interests.map((item) => {
                    const isSelected = interest === item;
                    return (
                      <TouchableOpacity
                        key={item}
                        style={[styles.pill, isSelected && styles.pillSelected]}
                        onPress={() => setInterest(item)}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            isSelected && styles.pillTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleRegisterSubmit}
                activeOpacity={0.8}
              >
                <Text style={styles.submitBtnText}>Complete Registration & Open Dashboard</Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.switchModeRow}
                onPress={() => setMode('login')}
              >
                <Text style={styles.switchModeText}>
                  Already registered? <Text style={styles.switchModeHighlight}>Log into your dashboard</Text>
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export const LoginModal = JoinModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderDark,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textDark,
  },
  closeBtn: {
    padding: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.cardDark,
    borderRadius: 14,
    padding: 4,
    marginHorizontal: 20,
    marginTop: 14,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: Colors.borderDark,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: Colors.primary,
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMutedDark,
  },
  toggleBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  formIntro: {
    fontSize: 13,
    color: Colors.textMutedDark,
    lineHeight: 19,
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.cardDark,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.textDark,
    fontSize: 14,
  },
  pillRow: {
    flexDirection: 'row',
  },
  pill: {
    backgroundColor: Colors.cardDark,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  pillSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMutedDark,
  },
  pillTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  switchModeRow: {
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 6,
  },
  switchModeText: {
    fontSize: 12,
    color: Colors.textMutedDark,
  },
  switchModeHighlight: {
    color: Colors.primaryLight,
    fontWeight: '700',
  },
});
