import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Button, Card, Text, TextInput, IconButton } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { addDog as addDogToState } from '../store/slices/dogsSlice';
import { addDog } from '../services/dogService';

export const AddDogScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector((state: RootState) => state.auth.user?.uid);
  
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [birthDate, setBirthDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [description, setDescription] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!userId) {
    return (
      <View style={styles.container}>
        <Text>Please log in first</Text>
      </View>
    );
  }

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setBirthDate(selectedDate);
    }
    setShowDatePicker(false);
  };

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera roll permission is required');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleRemovePhoto = () => {
    setPhotoUri(null);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter dog name');
      return;
    }

    if (!breed.trim()) {
      Alert.alert('Validation Error', 'Please enter dog breed');
      return;
    }

    try {
      setLoading(true);

      const dogData = {
        userId,
        name: name.trim(),
        breed: breed.trim(),
        birthDate: birthDate.toISOString(),
        description: description.trim(),
        photoURL: photoUri || '',
        createdAt: new Date().toISOString(),
      };

      const newDog = await addDog(dogData);
      dispatch(addDogToState(newDog));

      Alert.alert('Success', 'Dog profile created successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Add dog error:', error);
      Alert.alert('Error', 'Failed to create dog profile');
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
            <Text style={styles.headerTitle}>Create Dog Profile</Text>
            <Text style={styles.headerSubtitle}>Tell us about your furry friend</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Photo Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dog Photo</Text>
          {photoUri ? (
            <View style={styles.photoContainer}>
              <Image source={{ uri: photoUri }} style={styles.photo} />
              <TouchableOpacity
                style={styles.removePhotoButton}
                onPress={handleRemovePhoto}>
                <Text style={styles.removePhotoText}>Change Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.photoPlaceholder}
              onPress={handlePickImage}>
              <Text style={styles.photoPlaceholderIcon}>📷</Text>
              <Text style={styles.photoPlaceholderText}>Tap to add photo</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Name Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dog Name</Text>
          <TextInput
            label="What's your dog's name?"
            value={name}
            onChangeText={setName}
            placeholder="e.g., Max, Bella, Charlie"
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
          />
        </View>

        {/* Breed Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Breed</Text>
          <TextInput
            label="Dog breed"
            value={breed}
            onChangeText={setBreed}
            placeholder="e.g., Golden Retriever, Labrador"
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
          />
        </View>

        {/* Birth Date Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Birth Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}>
            <Text style={styles.dateButtonText}>
              {birthDate.toLocaleDateString()}
            </Text>
            <Text style={styles.dateButtonIcon}>📅</Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={birthDate}
              mode="date"
              display="spinner"
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <TextInput
            label="Tell us more about your dog"
            value={description}
            onChangeText={setDescription}
            placeholder="Personality, habits, allergies, etc."
            multiline
            numberOfLines={4}
            mode="outlined"
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading || !name.trim() || !breed.trim()}
            buttonColor="#FF6B6B"
            style={styles.submitButton}>
            Create Profile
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
  photoContainer: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  removePhotoButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFE5E5',
    alignItems: 'center',
  },
  removePhotoText: {
    color: '#FF6B6B',
    fontWeight: '600',
    fontSize: 14,
  },
  photoPlaceholder: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  photoPlaceholderIcon: {
    fontSize: 50,
    marginBottom: 12,
  },
  photoPlaceholderText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  dateButton: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  dateButtonIcon: {
    fontSize: 20,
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
