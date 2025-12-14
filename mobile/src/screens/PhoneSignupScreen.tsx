import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

interface PhoneSignupScreenProps {
  onSendCode: (phone: string) => Promise<void>;
  onBack: () => void;
  loading: boolean;
}

export const PhoneSignupScreen: React.FC<PhoneSignupScreenProps> = ({ onSendCode, onBack, loading }) => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSendCode = async () => {
    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }
    try {
      await onSendCode(phone);
    } catch (err: any) {
      setError(err.message || 'Failed to send code');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Enter Your Phone Number</Text>
        <Text style={styles.subtitle}>We'll send you a verification code</Text>

        <TextInput
          label="Phone Number"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setError('');
          }}
          placeholder="+1 (555) 000-0000"
          keyboardType="phone-pad"
          disabled={loading}
          style={styles.input}
        />

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Button
          mode="contained"
          onPress={handleSendCode}
          disabled={loading || !phone.trim()}
          buttonColor="#FF6B6B"
          style={styles.button}>
          {loading ? 'Sending...' : 'Send Code'}
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  backButton: {
    marginBottom: 30,
  },
  backText: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  content: {
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
  },
  input: {
    marginBottom: 20,
    backgroundColor: '#FFF',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginBottom: 15,
    marginTop: -10,
  },
  button: {
    marginTop: 20,
    paddingVertical: 6,
  },
});
