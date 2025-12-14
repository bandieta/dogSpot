import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  FlatList,
} from 'react-native';
import { Button, Card, Text, TextInput, IconButton, Portal, Dialog } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import { RootState, AppDispatch } from '../store';
import { addOpinion } from '../services/opinionService';

interface SelectedImage {
  uri: string;
  fileName: string;
}

export const AddOpinionScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector((state: RootState) => state.auth.user?.uid);
  const { dogs } = useSelector((state: RootState) => state.dogs);
  const { selectedDog } = useSelector((state: RootState) => state.dogs);

  const placeId = route.params?.placeId;
  const placeName = route.params?.placeName || 'This Place';

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);
  const [selectedDogId, setSelectedDogId] = useState(selectedDog?.id || (dogs.length > 0 ? dogs[0].id : null));
  const [loading, setLoading] = useState(false);
  const [selectDogDialogVisible, setSelectDogDialogVisible] = useState(false);

  if (!userId) {
    return (
      <View style={styles.container}>
        <Text>Please log in first</Text>
      </View>
    );
  }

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
        const asset = result.assets[0];
        const fileName = asset.uri.split('/').pop() || `image_${Date.now()}.jpg`;
        
        setSelectedImages([
          ...selectedImages,
          {
            uri: asset.uri,
            fileName,
          },
        ]);
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleRemoveImage = (index: number) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!comment.trim()) {
      Alert.alert('Validation Error', 'Please write a review');
      return;
    }

    if (!placeId) {
      Alert.alert('Error', 'Place not found');
      return;
    }

    try {
      setLoading(true);

      const opinionData = {
        placeId,
        userId,
        dogId: selectedDogId,
        rating,
        comment: comment.trim(),
        images: selectedImages,
        createdAt: new Date().toISOString(),
      };

      await addOpinion(opinionData);

      Alert.alert('Success', 'Review added successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Submit opinion error:', error);
      Alert.alert('Error', 'Failed to add review');
    } finally {
      setLoading(false);
    }
  };

  const renderRatingStars = () => {
    return (
      <View style={styles.ratingContainer}>
        {[1, 2, 3, 4, 5].map(star => (
          <TouchableOpacity
            key={star}
            onPress={() => setRating(star)}
            style={styles.starButton}>
            <Text style={[styles.star, star <= rating && styles.starFilled]}>
              {star <= rating ? '⭐' : '☆'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderImageThumbnail = ({ item, index }: { item: SelectedImage; index: number }) => (
    <View key={index} style={styles.imageThumbnailContainer}>
      <Image source={{ uri: item.uri }} style={styles.imageThumbnail} />
      <TouchableOpacity
        style={styles.removeImageButton}
        onPress={() => handleRemoveImage(index)}>
        <Text style={styles.removeImageButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  const selectedDogName = dogs.find(d => d.id === selectedDogId)?.name || 'Select a dog';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Write a Review</Text>
            <Text style={styles.headerSubtitle}>{placeName}</Text>
          </View>
          <IconButton
            icon="close"
            size={24}
            onPress={() => navigation.goBack()}
          />
        </View>

        {/* Rating Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How was your experience?</Text>
          <View style={styles.ratingCard}>
            {renderRatingStars()}
            <Text style={styles.ratingText}>{rating} out of 5 stars</Text>
          </View>
        </View>

        {/* Dog Selection Section */}
        {dogs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Associate with Dog</Text>
            <TouchableOpacity
              style={styles.dogSelectionButton}
              onPress={() => setSelectDogDialogVisible(true)}>
              <View style={styles.dogSelectionContent}>
                <Text style={styles.dogSelectionLabel}>Selected Dog:</Text>
                <Text style={styles.dogSelectionValue}>{selectedDogName}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Comment Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Review</Text>
          <TextInput
            label="Share your thoughts..."
            value={comment}
            onChangeText={setComment}
            placeholder="Tell other dog owners about this place. Is it clean? Well-maintained? Good for dogs?"
            placeholderTextColor="#CCC"
            multiline
            numberOfLines={6}
            mode="outlined"
            contentStyle={styles.textInput}
            outlineColor="#E0E0E0"
            activeOutlineColor="#FF6B6B"
          />
          <Text style={styles.characterCount}>{comment.length} characters</Text>
        </View>

        {/* Image Upload Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Photos</Text>
          <Button
            mode="outlined"
            onPress={handlePickImage}
            icon="image-plus"
            style={styles.addPhotoButton}
            labelStyle={styles.addPhotoLabel}>
            Add Photo ({selectedImages.length})
          </Button>

          {selectedImages.length > 0 && (
            <View style={styles.imagesContainer}>
              <FlatList
                data={selectedImages}
                renderItem={renderImageThumbnail}
                keyExtractor={(_, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                scrollEnabled
              />
            </View>
          )}
        </View>

        {/* Submit Section */}
        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading || !comment.trim()}
            buttonColor="#FF6B6B"
            style={styles.submitButton}>
            Submit Review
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

      {/* Dog Selection Dialog */}
      <Portal>
        <Dialog
          visible={selectDogDialogVisible}
          onDismiss={() => setSelectDogDialogVisible(false)}>
          <Dialog.Title>Select Your Dog</Dialog.Title>
          <Dialog.Content>
            <View style={styles.dogList}>
              {dogs.map(dog => (
                <TouchableOpacity
                  key={dog.id}
                  style={[
                    styles.dogListItem,
                    selectedDogId === dog.id && styles.dogListItemSelected,
                  ]}
                  onPress={() => {
                    setSelectedDogId(dog.id);
                    setSelectDogDialogVisible(false);
                  }}>
                  <Text style={styles.dogListItemText}>{dog.name}</Text>
                  {selectedDogId === dog.id && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setSelectDogDialogVisible(false)}>Close</Button>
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
  ratingCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
    gap: 8,
  },
  starButton: {
    padding: 8,
  },
  star: {
    fontSize: 32,
    opacity: 0.3,
  },
  starFilled: {
    opacity: 1,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  dogSelectionButton: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dogSelectionContent: {
    flex: 1,
  },
  dogSelectionLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  dogSelectionValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  chevron: {
    fontSize: 18,
    color: '#CCC',
  },
  textInput: {
    fontSize: 14,
    minHeight: 120,
    backgroundColor: '#FFF',
  },
  characterCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    textAlign: 'right',
  },
  addPhotoButton: {
    borderColor: '#FF6B6B',
    borderWidth: 1,
    borderRadius: 10,
  },
  addPhotoLabel: {
    color: '#FF6B6B',
  },
  imagesContainer: {
    marginTop: 15,
  },
  imageThumbnailContainer: {
    position: 'relative',
    marginRight: 12,
  },
  imageThumbnail: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  submitButton: {
    borderRadius: 10,
    marginBottom: 12,
  },
  cancelButton: {
    borderRadius: 10,
    borderColor: '#CCC',
  },
  dogList: {
    gap: 10,
    minWidth: 200,
  },
  dogListItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dogListItemSelected: {
    backgroundColor: '#FFE5E5',
  },
  dogListItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  checkmark: {
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
});
