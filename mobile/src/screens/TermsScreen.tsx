import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Button, Text, IconButton } from 'react-native-paper';

const termsContent = `Terms of Service

Last Updated: December 2025

1. Acceptance of Terms
By using DogSpot, you agree to comply with these terms and conditions. If you do not agree, please do not use our service.

2. Use License
We grant you a limited, non-exclusive, non-transferable license to use DogSpot for personal, non-commercial purposes. You agree not to:
- Reproduce or copy content
- Reverse engineer the app
- Use it for commercial purposes
- Violate any laws or regulations

3. User Responsibilities
You are responsible for:
- Maintaining confidential login credentials
- All activities under your account
- Accuracy of information provided
- Compliance with all applicable laws
- Respecting other users' rights

4. Content You Provide
- You retain ownership of content you post
- You grant DogSpot a license to use your content
- You warrant you have the right to post content
- You are responsible for content accuracy
- Prohibited content: hate speech, explicit material, harassment

5. Limitation of Liability
DogSpot is provided "as is" without warranties. We are not liable for:
- Indirect or consequential damages
- Lost data or profits
- Service interruptions
- Third-party actions
- User-generated content

6. Indemnification
You agree to indemnify and hold harmless DogSpot from claims arising from:
- Your use of the service
- Violation of these terms
- Violation of laws
- Infringement of third-party rights
- Your user-generated content

7. Modifications to Service
We reserve the right to:
- Modify or discontinue features
- Change pricing or terms
- Remove content or users
- Provide notice when possible

8. Termination
We may terminate your account if you:
- Violate these terms
- Engage in illegal activities
- Harass or threaten others
- Misuse the platform

9. Dispute Resolution
- First, try to resolve informally with us
- If unresolved, disputes are subject to binding arbitration
- Governed by applicable law

10. Contact Information
For terms inquiries, contact:
terms@dogspot.app
`;

export const TermsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Terms of Service</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Content */}
        <View style={styles.section}>
          <Text style={styles.content}>{termsContent}</Text>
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
