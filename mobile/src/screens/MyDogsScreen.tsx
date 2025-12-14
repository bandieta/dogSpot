import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Button, Card, Text, IconButton, Dialog, Portal } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setDogs, setSelectedDog, addDog as addDogToState } from '../store/slices/dogsSlice';
import { getUserDogs } from '../services/dogService';
import { Dog } from '../types';

export const MyDogsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector((state: RootState) => state.auth.user?.uid);
  const { dogs, selectedDog } = useSelector((state: RootState) => state.dogs);
  const [loading, setLoading] = useState(true);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [dogToDelete, setDogToDelete] = useState<Dog | null>(null);

  useEffect(() => {
    loadDogs();
  }, [userId]);

  const loadDogs = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const dogsData = await getUserDogs(userId);
      dispatch(setDogs(dogsData));

      // Select first dog if none selected
      if (dogsData.length > 0 && !selectedDog) {
        dispatch(setSelectedDog(dogsData[0]));
      }
    } catch (error) {
      console.error('Load dogs error:', error);
      Alert.alert('Error', 'Failed to load your dogs');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDog = () => {
    navigation.navigate('AddDog');
  };

  const handleEditDog = (dog: Dog) => {
    navigation.navigate('EditDog', { dogId: dog.id });
  };

  const handleSelectDog = (dog: Dog) => {
    dispatch(setSelectedDog(dog));
  };

  const handleDeleteDog = (dog: Dog) => {
    setDogToDelete(dog);
    setDeleteDialogVisible(true);
  };

  const confirmDelete = async () => {
    if (!dogToDelete) return;

    try {
      // Delete dog would go here
      // await deleteDog(dogToDelete.id);
      
      // Remove from local state
      const updatedDogs = dogs.filter(d => d.id !== dogToDelete.id);
      dispatch(setDogs(updatedDogs));

      // If deleted dog was selected, select another
      if (selectedDog?.id === dogToDelete.id && updatedDogs.length > 0) {
        dispatch(setSelectedDog(updatedDogs[0]));
      }

      setDeleteDialogVisible(false);
      setDogToDelete(null);
      Alert.alert('Success', 'Dog deleted successfully');
    } catch (error) {
      console.error('Delete dog error:', error);
      Alert.alert('Error', 'Failed to delete dog');
    }
  };

  const renderDogCard = ({ item }: { item: Dog }) => {
    const isSelected = selectedDog?.id === item.id;
    const age = calculateAge(item.birthDate);

    return (
      <TouchableOpacity
        style={[styles.dogCard, isSelected && styles.selectedCard]}
        onPress={() => handleSelectDog(item)}>
        <Card style={[styles.card, isSelected && styles.selectedCardStyle]}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <View style={styles.dogInfo}>
                <Text style={styles.dogName}>{item.name}</Text>
                <Text style={styles.dogBreed}>{item.breed}</Text>
              </View>
              <View style={styles.actions}>
                <IconButton
                  icon="pencil"
                  size={20}
                  onPress={() => handleEditDog(item)}
                  iconColor="#FF6B6B"
                />
                <IconButton
                  icon="trash-can"
                  size={20}
                  onPress={() => handleDeleteDog(item)}
                  iconColor="#F44336"
                />
              </View>
            </View>

            {item.photoURL ? (
              <Image
                source={{ uri: item.photoURL }}
                style={styles.dogPhoto}
              />
            ) : (
              <View style={styles.dogPhotoPlaceholder}>
                <Text style={styles.photoPlaceholder}>📷</Text>
              </View>
            )}

            <View style={styles.dogDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Age:</Text>
                <Text style={styles.detailValue}>{age} years</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Birth Date:</Text>
                <Text style={styles.detailValue}>
                  {new Date(item.birthDate).toLocaleDateString()}
                </Text>
              </View>
              {item.description && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>About:</Text>
                  <Text style={styles.detailValue}>{item.description}</Text>
                </View>
              )}
            </View>

            {isSelected && (
              <View style={styles.selectedBadge}>
                <Text style={styles.selectedBadgeText}>✓ Selected</Text>
              </View>
            )}
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Dogs</Text>
        <Button
          mode="contained"
          onPress={handleAddDog}
          buttonColor="#FF6B6B"
          icon="plus">
          Add Dog
        </Button>
      </View>

      {/* Dogs List */}
      {dogs.length > 0 ? (
        <FlatList
          data={dogs}
          renderItem={renderDogCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No Dogs Yet</Text>
          <Text style={styles.emptyDescription}>
            Create your first dog profile to get started
          </Text>
          <Button
            mode="contained"
            onPress={handleAddDog}
            buttonColor="#FF6B6B"
            style={styles.emptyButton}>
            Create First Dog
          </Button>
        </View>
      )}

      {/* Delete Confirmation Dialog */}
      <Portal>
        <Dialog
          visible={deleteDialogVisible}
          onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Delete Dog?</Dialog.Title>
          <Dialog.Content>
            <Text>
              Are you sure you want to delete {dogToDelete?.name}? This action cannot be
              undone.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)}>Cancel</Button>
            <Button onPress={confirmDelete} textColor="#F44336">
              Delete
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const calculateAge = (birthDate: string): number => {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F5',
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 15,
    paddingBottom: 30,
  },
  dogCard: {
    marginBottom: 15,
  },
  selectedCard: {
    opacity: 1,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  selectedCardStyle: {
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dogInfo: {
    flex: 1,
  },
  dogName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  dogBreed: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    marginRight: -8,
  },
  dogPhoto: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
    resizeMode: 'cover',
  },
  dogPhotoPlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholder: {
    fontSize: 60,
  },
  dogDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 13,
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  selectedBadge: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#FFE5E5',
    borderRadius: 6,
    alignItems: 'center',
  },
  selectedBadgeText: {
    color: '#FF6B6B',
    fontWeight: '600',
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyButton: {
    borderRadius: 8,
  },
});
