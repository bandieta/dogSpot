import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Button, Card, Text, Divider, IconButton, Dialog, Portal } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { clearAuth } from '../store/slices/authSlice';
import { signOut } from '../services/authService';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const [signOutDialogVisible, setSignOutDialogVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await signOut();
      dispatch(clearAuth());
      setSignOutDialogVisible(false);
    } catch (error) {
      console.error('Sign out error:', error);
      Alert.alert('Error', 'Failed to sign out');
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToScreen = (screenName: string) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>👤</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email || user?.phoneNumber || 'No email'}</Text>
          </View>
          <IconButton
            icon="pencil"
            size={24}
            onPress={() => handleNavigateToScreen('EditProfile')}
            iconColor="#FF6B6B"
          />
        </View>

        {/* Account Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <Card style={styles.card}>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('EditProfile')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Edit Profile</Text>
                <Text style={styles.settingDescription}>Update your name and information</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('ChangePassword')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Change Password</Text>
                <Text style={styles.settingDescription}>Update your password</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('NotificationSettings')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>Manage notification preferences</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <Card style={styles.card}>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('Theme')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Theme</Text>
                <Text style={styles.settingDescription}>Choose dark or light mode</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('Language')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Language</Text>
                <Text style={styles.settingDescription}>English (US)</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Help & Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>
          <Card style={styles.card}>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('FAQ')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>FAQ</Text>
                <Text style={styles.settingDescription}>Frequently asked questions</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('ContactSupport')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Contact Support</Text>
                <Text style={styles.settingDescription}>Get help from our team</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('Privacy')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Privacy Policy</Text>
                <Text style={styles.settingDescription}>Read our privacy terms</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <Divider style={styles.divider} />
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => handleNavigateToScreen('Terms')}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Terms of Service</Text>
                <Text style={styles.settingDescription}>Read our terms</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </Card>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Card style={styles.card}>
            <View style={styles.aboutContent}>
              <Text style={styles.appName}>DogSpot</Text>
              <Text style={styles.version}>Version 1.0.0</Text>
              <Text style={styles.tagline}>Find dog-friendly places near you</Text>
            </View>
          </Card>
        </View>

        {/* Sign Out Button */}
        <View style={styles.signOutSection}>
          <Button
            mode="contained"
            onPress={() => setSignOutDialogVisible(true)}
            buttonColor="#F44336"
            loading={loading}
            disabled={loading}
            style={styles.signOutButton}>
            Sign Out
          </Button>
        </View>
      </ScrollView>

      {/* Sign Out Confirmation Dialog */}
      <Portal>
        <Dialog
          visible={signOutDialogVisible}
          onDismiss={() => setSignOutDialogVisible(false)}>
          <Dialog.Title>Sign Out?</Dialog.Title>
          <Dialog.Content>
            <Text>Are you sure you want to sign out? You'll need to log in again to access your account.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setSignOutDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleSignOut} textColor="#F44336" loading={loading}>
              Sign Out
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
  },
  scrollContent: {
    paddingVertical: 15,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 12,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatar: {
    fontSize: 32,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: '#666',
  },
  section: {
    marginHorizontal: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
    marginBottom: 10,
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
  chevron: {
    fontSize: 18,
    color: '#CCC',
    marginLeft: 10,
  },
  divider: {
    backgroundColor: '#F0F0F0',
  },
  aboutContent: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  version: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
  },
  tagline: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },
  signOutSection: {
    marginHorizontal: 15,
    marginBottom: 40,
  },
  signOutButton: {
    borderRadius: 8,
  },
});
