import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Button, TextInput, ActivityIndicator } from 'react-native-paper';

interface DogProfileSetupScreenProps {
  onSubmit: (data: { name: string; breed: string; birthDate: string }) => Promise<void>;
  onSkip: () => void;
  loading: boolean;
}

export const DogProfileSetupScreen: React.FC<DogProfileSetupScreenProps> = ({ onSubmit, onSkip, loading }) => {
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!name.trim() || !breed.trim() || !birthDate.trim()) {
      setError('All fields are required');
      return;
    }

    try {
      await onSubmit({ name, breed, birthDate });
    } catch (err: any) {
      setError(err.message || 'Failed to create dog profile');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Add Your Dog</Text>
        <Text style={styles.subtitle}>Help us personalize your experience</Text>

        <TextInput
          label="Dog Name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError('');
          }}
          disabled={loading}
          style={styles.input}
          placeholder="e.g., Max"
        />

        <TextInput
          label="Breed"
          value={breed}
          onChangeText={(text) => {
            setBreed(text);
            setError('');
          }}
          disabled={loading}
          style={styles.input}
          placeholder="e.g., Golden Retriever"
        />

        <TextInput
          label="Birth Date"
          value={birthDate}
          onChangeText={(text) => {
            setBirthDate(text);
            setError('');
          }}
          disabled={loading}
          style={styles.input}
          placeholder="YYYY-MM-DD"
        />

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Button
          mode="contained"
          onPress={handleSubmit}
          disabled={loading || !name.trim() || !breed.trim() || !birthDate.trim()}
          buttonColor="#FF6B6B"
          style={styles.submitButton}>
          {loading ? 'Creating...' : 'Create Dog Profile'}
        </Button>

        <Button
          mode="outlined"
          onPress={onSkip}
          disabled={loading}
          style={styles.skipButton}>
          Skip for Now
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 40,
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
    marginBottom: 15,
    backgroundColor: '#FFF',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginBottom: 15,
  },
  submitButton: {
    marginTop: 20,
    paddingVertical: 6,
    marginBottom: 12,
  },
  skipButton: {
    paddingVertical: 6,
  },
});
