import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

interface PhoneVerificationScreenProps {
  phone: string;
  onVerify: (code: string) => Promise<void>;
  onBack: () => void;
  loading: boolean;
}

export const PhoneVerificationScreen: React.FC<PhoneVerificationScreenProps> = ({
  phone,
  onVerify,
  onBack,
  loading,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVerify = async () => {
    if (!code.trim() || code.length < 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }
    try {
      await onVerify(code);
    } catch (err: any) {
      setError(err.message || 'Invalid code');
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Verify Your Phone</Text>
        <Text style={styles.subtitle}>Code sent to {phone}</Text>

        <TextInput
          label="Verification Code"
          value={code}
          onChangeText={(text) => {
            setCode(text.replace(/[^0-9]/g, '').slice(0, 6));
            setError('');
          }}
          placeholder="000000"
          keyboardType="numeric"
          maxLength={6}
          disabled={loading}
          style={styles.input}
        />

        <Text style={styles.timerText}>
          Code expires in {minutes}:{seconds.toString().padStart(2, '0')}
        </Text>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Button
          mode="contained"
          onPress={handleVerify}
          disabled={loading || code.length < 6}
          buttonColor="#FF6B6B"
          style={styles.button}>
          {loading ? 'Verifying...' : 'Verify Code'}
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
    marginBottom: 10,
    backgroundColor: '#FFF',
  },
  timerText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginBottom: 15,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginBottom: 15,
  },
  button: {
    marginTop: 20,
    paddingVertical: 6,
  },
});
