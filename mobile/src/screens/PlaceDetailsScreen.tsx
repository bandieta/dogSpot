import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Button, Text, Card, IconButton } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setSelectedPlace, updatePlace } from '../store/slices/placesSlice';
import { getPlace, votePlace } from '../services/placeService';
import { getPlaceOpinions } from '../services/opinionService';
import { Opinion } from '../types';

export const PlaceDetailsScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { placeId } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const selectedPlace = useSelector((state: RootState) => state.places.selectedPlace);
  const userId = useSelector((state: RootState) => state.auth.user?.uid);
  const [opinions, setOpinions] = useState<Opinion[]>([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    loadPlaceDetails();
  }, [placeId]);

  const loadPlaceDetails = async () => {
    try {
      setLoading(true);
      const place = await getPlace(placeId);
      if (place) {
        dispatch(setSelectedPlace(place));
        const opinionsData = await getPlaceOpinions(placeId);
        setOpinions(opinionsData);
      }
    } catch (error) {
      console.error('Load place details error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (voteType: 'up' | 'down') => {
    if (!userId || !selectedPlace) return;

    try {
      setVoting(true);
      await votePlace(userId, selectedPlace.id, voteType);
      
      // Refresh place data
      const updatedPlace = await getPlace(placeId);
      if (updatedPlace) {
        dispatch(setSelectedPlace(updatedPlace));
      }
    } catch (error) {
      console.error('Vote error:', error);
    } finally {
      setVoting(false);
    }
  };

  const handleAddOpinion = () => {
    navigation.navigate('AddOpinion', { placeId });
  };

  const renderOpinionCard = ({ item }: { item: Opinion }) => {
    const rating = Array(5)
      .fill(0)
      .map((_, i) => (i < item.rating ? '⭐' : '☆'))
      .join('');

    return (
      <Card style={styles.opinionCard}>
        <Card.Content>
          <View style={styles.opinionHeader}>
            <Text style={styles.rating}>{rating}</Text>
            <Text style={styles.reviewDate}>
              {new Date(item.createdAt).toLocaleDateString()}
            </Text>
          </View>

          {item.text && <Text style={styles.reviewText}>{item.text}</Text>}

          {item.photos && item.photos.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.photoScroll}>
              {item.photos.map((photo, index) => (
                <Image
                  key={index}
                  source={{ uri: photo }}
                  style={styles.reviewPhoto}
                />
              ))}
            </ScrollView>
          )}
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  if (!selectedPlace) {
    return (
      <View style={styles.errorContainer}>
        <Text>Place not found</Text>
      </View>
    );
  }

  const averageRating = opinions.length > 0
    ? (opinions.reduce((sum, op) => sum + op.rating, 0) / opinions.length).toFixed(1)
    : 'N/A';

  return (
    <ScrollView style={styles.container}>
      {/* Place Photos */}
      {selectedPlace.photos && selectedPlace.photos.length > 0 && (
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.photoContainer}>
          {selectedPlace.photos.map((photo, index) => (
            <Image
              key={index}
              source={{ uri: photo }}
              style={styles.placePhoto}
            />
          ))}
        </ScrollView>
      )}

      {/* Place Info */}
      <View style={styles.infoSection}>
        <Text style={styles.placeName}>{selectedPlace.name}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Category:</Text>
          <Text style={styles.value}>{selectedPlace.category}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value}>{selectedPlace.address}</Text>
        </View>

        {selectedPlace.description && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Description:</Text>
            <Text style={styles.value}>{selectedPlace.description}</Text>
          </View>
        )}

        {selectedPlace.website && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Website:</Text>
            <Text style={styles.value}>{selectedPlace.website}</Text>
          </View>
        )}

        {selectedPlace.phone && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Phone:</Text>
            <Text style={styles.value}>{selectedPlace.phone}</Text>
          </View>
        )}

        {selectedPlace.openingHours && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Hours:</Text>
            <Text style={styles.value}>{selectedPlace.openingHours}</Text>
          </View>
        )}
      </View>

      {/* Voting Section */}
      <Card style={styles.votingCard}>
        <Card.Content>
          <View style={styles.votingContainer}>
            <View style={styles.voteColumn}>
              <IconButton
                icon="thumb-up"
                size={24}
                onPress={() => handleVote('up')}
                disabled={voting}
                iconColor="#4CAF50"
              />
              <Text style={styles.voteCount}>{selectedPlace.upVotes}</Text>
            </View>

            <View style={styles.ratingContainer}>
              <Text style={styles.ratingLabel}>Average Rating</Text>
              <Text style={styles.ratingValue}>{averageRating}/5 ⭐</Text>
            </View>

            <View style={styles.voteColumn}>
              <IconButton
                icon="thumb-down"
                size={24}
                onPress={() => handleVote('down')}
                disabled={voting}
                iconColor="#F44336"
              />
              <Text style={styles.voteCount}>{selectedPlace.downVotes}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Opinions Section */}
      <View style={styles.opinionsSection}>
        <View style={styles.opinionsHeader}>
          <Text style={styles.opinionsTitle}>Reviews ({opinions.length})</Text>
          <Button
            mode="contained"
            onPress={handleAddOpinion}
            buttonColor="#FF6B6B"
            style={styles.addOpinionButton}>
            Add Opinion
          </Button>
        </View>

        {opinions.length > 0 ? (
          <FlatList
            data={opinions}
            renderItem={renderOpinionCard}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.opinionsList}
          />
        ) : (
          <View style={styles.noOpinions}>
            <Text style={styles.noOpinionsText}>
              No reviews yet. Be the first to share your experience!
            </Text>
          </View>
        )}
      </View>

      {/* Map Button */}
      <Button
        mode="outlined"
        onPress={() => navigation.navigate('Map')}
        style={styles.mapButton}
        textColor="#FF6B6B">
        View on Map
      </Button>
    </ScrollView>
  );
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoContainer: {
    height: 250,
    backgroundColor: '#E8E8E8',
  },
  placePhoto: {
    width: 400,
    height: 250,
    resizeMode: 'cover',
  },
  infoSection: {
    padding: 20,
    backgroundColor: '#FFF',
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 10,
  },
  placeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoRow: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B6B',
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: '#666',
  },
  votingCard: {
    marginHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#FFF',
  },
  votingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  voteColumn: {
    alignItems: 'center',
    gap: 4,
  },
  voteCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingContainer: {
    alignItems: 'center',
  },
  ratingLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  ratingValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  opinionsSection: {
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  opinionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  opinionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  addOpinionButton: {
    borderRadius: 6,
  },
  opinionsList: {
    gap: 12,
  },
  opinionCard: {
    backgroundColor: '#FFF',
    marginBottom: 0,
  },
  opinionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  reviewText: {
    fontSize: 13,
    color: '#333',
    marginBottom: 8,
    lineHeight: 18,
  },
  photoScroll: {
    marginTop: 8,
  },
  reviewPhoto: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
    resizeMode: 'cover',
  },
  noOpinions: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  noOpinionsText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  mapButton: {
    marginHorizontal: 10,
    marginBottom: 20,
    borderColor: '#FF6B6B',
  },
});
