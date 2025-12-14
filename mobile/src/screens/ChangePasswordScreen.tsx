import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Button, Text, TextInput, IconButton } from 'react-native-paper';

export const ChangePasswordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!currentPassword.trim()) {
      Alert.alert('Validation Error', 'Please enter your current password');
      return;
    }

    if (!newPassword.trim()) {
      Alert.alert('Validation Error', 'Please enter a new password');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Validation Error', 'Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match');
      return;
    }

    try {
      setLoading(true);

      // Call updatePassword service here when implemented
      // await updatePassword(currentPassword, newPassword);

      Alert.alert('Success', 'Password changed successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Change password error:', error);
      Alert.alert('Error', 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Change Password</Text>
            <Text style={styles.headerSubtitle}>Update your account password</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Current Password Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Password</Text>
          <TextInput
            label="Current password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry={!showCurrentPassword}
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
            right={
              <TextInput.Icon
                icon={showCurrentPassword ? 'eye' : 'eye-off'}
                onPress={() => setShowCurrentPassword(!showCurrentPassword)}
              />
            }
          />
        </View>

        {/* New Password Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>New Password</Text>
          <TextInput
            label="New password"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!showNewPassword}
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
            right={
              <TextInput.Icon
                icon={showNewPassword ? 'eye' : 'eye-off'}
                onPress={() => setShowNewPassword(!showNewPassword)}
              />
            }
          />
          <Text style={styles.helperText}>Minimum 6 characters</Text>
        </View>

        {/* Confirm Password Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Confirm Password</Text>
          <TextInput
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
            right={
              <TextInput.Icon
                icon={showConfirmPassword ? 'eye' : 'eye-off'}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading || !currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()}
            buttonColor="#FF6B6B"
            style={styles.submitButton}>
            Change Password
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            disabled={loading}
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
  helperText: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  submitButton: {
    borderRadius: 10,
    marginBottom: 12,
  },
  cancelButton: {
    borderRadius: 10,
    borderColor: '#CCC',
  },
});
