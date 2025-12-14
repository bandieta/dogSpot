import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Button, TextInput, Text, IconButton, Divider, Chip } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const ISSUE_CATEGORIES = [
  'Bug Report',
  'Feature Request',
  'Account Issue',
  'Payment Issue',
  'General Inquiry',
  'Other',
];

export const ContactSupportScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    // Validation
    if (!selectedCategory.trim()) {
      Alert.alert('Validation Error', 'Please select an issue category');
      return;
    }

    if (!subject.trim()) {
      Alert.alert('Validation Error', 'Please enter a subject');
      return;
    }

    if (!message.trim()) {
      Alert.alert('Validation Error', 'Please enter a detailed message');
      return;
    }

    if (message.length < 10) {
      Alert.alert('Validation Error', 'Please provide at least 10 characters in your message');
      return;
    }

    try {
      setLoading(true);

      // Prepare support request data
      const supportRequest = {
        userId: user?.uid,
        userEmail: user?.email,
        category: selectedCategory,
        subject,
        message,
        timestamp: new Date().toISOString(),
      };

      // TODO: Send to Firebase or backend API
      // const response = await submitSupportRequest(supportRequest);

      // Simulate submission delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      Alert.alert(
        'Success',
        'Your support request has been submitted. Our team will respond within 24 hours.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to submit support request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedCategory('');
    setSubject('');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Contact Support</Text>
            <Text style={styles.headerSubtitle}>We're here to help</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* User Info Display */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{user?.email || 'user@example.com'}</Text>
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Issue Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Issue Category *</Text>
          <View style={styles.categoriesContainer}>
            {ISSUE_CATEGORIES.map((category) => (
              <Chip
                key={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.chip,
                  selectedCategory === category && styles.chipSelected,
                ]}
                textStyle={[
                  styles.chipText,
                  selectedCategory === category && styles.chipTextSelected,
                ]}
              >
                {category}
              </Chip>
            ))}
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Subject */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subject *</Text>
          <TextInput
            placeholder="Brief subject of your issue"
            value={subject}
            onChangeText={setSubject}
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        <Divider style={styles.divider} />

        {/* Message */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Message *</Text>
          <Text style={styles.helpText}>Please provide as much detail as possible</Text>
          <TextInput
            placeholder="Describe your issue or question in detail..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={8}
            style={[styles.input, styles.messageInput]}
            placeholderTextColor="#999"
            textAlignVertical="top"
          />
          <Text style={styles.characterCount}>
            {message.length} / 1000 characters
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            buttonColor="#FF6B6B"
            style={styles.submitButton}
          >
            {loading ? 'Submitting...' : 'Submit Request'}
          </Button>

          <Button
            mode="outlined"
            onPress={handleReset}
            disabled={loading}
            style={styles.resetButton}
          >
            Clear
          </Button>
        </View>

        {/* FAQ Link */}
        <View style={styles.section}>
          <View style={styles.helpBox}>
            <Text style={styles.helpBoxTitle}>Need Quick Help?</Text>
            <Text style={styles.helpBoxText}>
              Check our FAQ for common questions and answers.
            </Text>
            <Button
              mode="text"
              compact
              onPress={() => navigation.navigate('FAQ')}
              labelStyle={styles.helpBoxLink}
            >
              View FAQ →
            </Button>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
  },
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 15,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  section: {
    marginHorizontal: 15,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  divider: {
    marginVertical: 15,
    backgroundColor: '#E0E0E0',
  },
  infoBox: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginVertical: 4,
    backgroundColor: '#F5F5F5',
    borderColor: '#DDD',
  },
  chipSelected: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  chipText: {
    fontSize: 12,
    color: '#666',
  },
  chipTextSelected: {
    color: '#FFF',
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  messageInput: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    minHeight: 120,
  },
  helpText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  characterCount: {
    fontSize: 11,
    color: '#BBB',
    textAlign: 'right',
  },
  submitButton: {
    borderRadius: 10,
    marginBottom: 10,
  },
  resetButton: {
    borderRadius: 10,
    borderColor: '#DDD',
  },
  helpBox: {
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  helpBoxTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  helpBoxText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  helpBoxLink: {
    fontSize: 13,
    color: '#FF6B6B',
  },
});
