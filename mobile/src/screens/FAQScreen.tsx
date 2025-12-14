import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Button, Text, Card, IconButton, Divider } from 'react-native-paper';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What is DogSpot?',
    answer: 'DogSpot is an app that helps dog owners discover and share dog-friendly places including parks, restaurants, hotels, and other locations where dogs are welcome.',
  },
  {
    question: 'How do I add a new place?',
    answer: 'You can add a new place through the app by clicking the "Add Place" button. Provide details about the location, category, and any specific information about dog policies.',
  },
  {
    question: 'Can I upload photos of places?',
    answer: 'Yes! You can upload photos when adding reviews or creating new place entries. Photos help other dog owners get a better sense of the place.',
  },
  {
    question: 'How do reviews and ratings work?',
    answer: 'Users can rate places from 1-5 stars and leave detailed reviews. You can also associate reviews with your dogs. The app calculates average ratings across all reviews.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes, your data is stored securely using Firebase. We use industry-standard encryption and only share public data about places with other users.',
  },
  {
    question: 'How many dogs can I add?',
    answer: 'You can add as many dogs as you want! Each dog can have its own profile with photos and information.',
  },
  {
    question: 'Can I edit my reviews?',
    answer: 'Yes, you can edit or delete your own reviews at any time. Just navigate to your profile and manage your opinions.',
  },
  {
    question: 'How accurate are place locations?',
    answer: 'We use GPS coordinates to map places. Users can report inaccurate locations, and our team reviews and corrects them regularly.',
  },
];

export const FAQScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
            <Text style={styles.headerSubtitle}>Find answers to common questions</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* FAQ Items */}
        <View style={styles.section}>
          {faqData.map((item, index) => (
            <Card
              key={index}
              style={[styles.faqCard, expandedIndex === index && styles.faqCardExpanded]}>
              <View
                style={styles.faqHeader}
                onTouchEnd={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }>
                <Text style={styles.faqQuestion}>{item.question}</Text>
                <Text style={styles.expandIcon}>
                  {expandedIndex === index ? '▼' : '▶'}
                </Text>
              </View>
              {expandedIndex === index && (
                <>
                  <Divider />
                  <Text style={styles.faqAnswer}>{item.answer}</Text>
                </>
              )}
            </Card>
          ))}
        </View>

        {/* Close Button */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={() => navigation.goBack()}
            buttonColor="#FF6B6B"
            style={styles.closeButton}>
            Close
          </Button>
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
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginHorizontal: 15,
    marginTop: 20,
  },
  faqCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqCardExpanded: {
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  expandIcon: {
    fontSize: 12,
    color: '#FF6B6B',
    marginLeft: 10,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#666',
    paddingVertical: 15,
    paddingHorizontal: 16,
    lineHeight: 20,
  },
  closeButton: {
    borderRadius: 10,
  },
});
