import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Button, Switch, Text, Divider, Card, IconButton } from 'react-native-paper';

export const NotificationSettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [newPlaces, setNewPlaces] = useState(true);
  const [newReviews, setNewReviews] = useState(true);
  const [friendActivity, setFriendActivity] = useState(true);
  const [eventReminders, setEventReminders] = useState(false);

  const handleSave = () => {
    // Save notification settings to Firebase
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Notifications</Text>
            <Text style={styles.headerSubtitle}>Manage your notification preferences</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Push Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Push Notifications</Text>
          <Card style={styles.card}>
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Enable Push Notifications</Text>
                <Text style={styles.settingDescription}>Get real-time alerts on your device</Text>
              </View>
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
                color="#FF6B6B"
              />
            </View>
          </Card>
        </View>

        {/* Email Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Email Notifications</Text>
          <Card style={styles.card}>
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Enable Email Notifications</Text>
                <Text style={styles.settingDescription}>Receive updates via email</Text>
              </View>
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                color="#FF6B6B"
              />
            </View>
          </Card>
        </View>

        {/* Notification Types Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Types</Text>
          <Card style={styles.card}>
            {/* New Places */}
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>New Dog-Friendly Places</Text>
                <Text style={styles.settingDescription}>When new places are added</Text>
              </View>
              <Switch
                value={newPlaces}
                onValueChange={setNewPlaces}
                color="#FF6B6B"
              />
            </View>
            <Divider style={styles.divider} />

            {/* New Reviews */}
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>New Reviews</Text>
                <Text style={styles.settingDescription}>When places get new reviews</Text>
              </View>
              <Switch
                value={newReviews}
                onValueChange={setNewReviews}
                color="#FF6B6B"
              />
            </View>
            <Divider style={styles.divider} />

            {/* Friend Activity */}
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Friend Activity</Text>
                <Text style={styles.settingDescription}>When friends join or share</Text>
              </View>
              <Switch
                value={friendActivity}
                onValueChange={setFriendActivity}
                color="#FF6B6B"
              />
            </View>
            <Divider style={styles.divider} />

            {/* Event Reminders */}
            <View style={styles.settingItem}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Event Reminders</Text>
                <Text style={styles.settingDescription}>Reminders for dog-related events</Text>
              </View>
              <Switch
                value={eventReminders}
                onValueChange={setEventReminders}
                color="#FF6B6B"
              />
            </View>
          </Card>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handleSave}
            buttonColor="#FF6B6B"
            style={styles.saveButton}>
            Save Settings
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}>
            Cancel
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
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  settingContent: {
    flex: 1,
    marginRight: 10,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: '#999',
  },
  divider: {
    backgroundColor: '#F0F0F0',
  },
  saveButton: {
    borderRadius: 10,
    marginBottom: 12,
  },
  cancelButton: {
    borderRadius: 10,
    borderColor: '#CCC',
  },
});
