import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Button, Text, IconButton } from 'react-native-paper';

const privacyContent = `Privacy Policy

Last Updated: December 2025

1. Information We Collect
We collect information you provide directly, including:
- Account registration data (name, email, phone)
- Profile information (dog profiles, photos)
- Location data (with your permission)
- Usage data and preferences

2. How We Use Your Information
We use your information to:
- Provide and improve our services
- Send notifications and updates
- Personalize your experience
- Analyze usage patterns
- Comply with legal obligations

3. Data Storage and Security
Your data is stored securely using:
- Firebase Cloud Storage
- End-to-end encryption
- SSL/TLS protocols
- Regular security audits

4. Your Privacy Rights
You have the right to:
- Access your personal data
- Correct inaccurate information
- Delete your account and data
- Opt-out of communications
- Request data portability

5. Third-Party Sharing
We do not sell or share your personal data with third parties except:
- Service providers (Firebase, Google Maps)
- Legal requirements
- With your explicit consent

6. Contact Us
If you have privacy concerns, contact us at:
privacy@dogspot.app

7. Changes to This Policy
We may update this policy periodically. We will notify you of significant changes.
`;

export const PrivacyScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Privacy Policy</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Content */}
        <View style={styles.section}>
          <Text style={styles.content}>{privacyContent}</Text>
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
  },
  section: {
    marginHorizontal: 15,
    marginTop: 20,
  },
  content: {
    fontSize: 13,
    color: '#666',
    lineHeight: 22,
  },
  closeButton: {
    borderRadius: 10,
  },
});
