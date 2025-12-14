import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList, TouchableOpacity, Text as RNText } from 'react-native';
import { Button, TextInput, Checkbox, Slider } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setPlaces, setFilter } from '../store/slices/placesSlice';
import { getAllPlaces, getPlacesByCategory } from '../services/placeService';
import { Place } from '../types';

const CATEGORIES = [
  { id: 'wybieg', label: 'Dog Park (Open)' },
  { id: 'wybieg_zamkniety', label: 'Dog Park (Enclosed)' },
  { id: 'restauracja', label: 'Restaurant' },
  { id: 'hotel', label: 'Hotel' },
  { id: 'inne', label: 'Other' },
];

interface FilteredResult {
  place: Place;
  distance?: number;
}

export const SearchScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { places, filter } = useSelector((state: RootState) => state.places);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [radius, setRadius] = useState(10); // km
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'newest'>('distance');
  const [filteredResults, setFilteredResults] = useState<FilteredResult[]>([]);
  const [loading, setLoading] = useState(false);

  // Load all places
  useEffect(() => {
    const loadPlaces = async () => {
      try {
        setLoading(true);
        const placesData = await getAllPlaces();
        dispatch(setPlaces(placesData));
      } catch (error) {
        console.error('Load places error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPlaces();
  }, [dispatch]);

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [searchQuery, selectedCategories, radius, sortBy, places]);

  const applyFilters = () => {
    let results: FilteredResult[] = [...places];

    // Filter by search query
    if (searchQuery.trim()) {
      results = results.filter(
        place =>
          place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          place.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      results = results.filter(place => selectedCategories.includes(place.category));
    }

    // Map to filtered results with distance
    const resultsWithDistance = results.map(place => ({
      place,
      distance: 0, // Distance calculation would require user location
    }));

    // Sort
    const sorted = [...resultsWithDistance].sort((a, b) => {
      if (sortBy === 'distance') {
        return (a.distance || 0) - (b.distance || 0);
      } else if (sortBy === 'rating') {
        const ratingA = a.place.upVotes - a.place.downVotes;
        const ratingB = b.place.upVotes - b.place.downVotes;
        return ratingB - ratingA;
      } else if (sortBy === 'newest') {
        return new Date(b.place.createdAt).getTime() - new Date(a.place.createdAt).getTime();
      }
      return 0;
    });

    setFilteredResults(sorted);
    dispatch(setFilter({ categories: selectedCategories, radius }));
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setRadius(10);
    setSortBy('distance');
  };

  const handlePlacePress = (placeId: string) => {
    navigation.navigate('PlaceDetails', { placeId });
  };

  const renderPlaceCard = ({ item }: { item: FilteredResult }) => (
    <TouchableOpacity
      style={styles.placeCard}
      onPress={() => handlePlacePress(item.place.id)}>
      <View style={styles.placeHeader}>
        <RNText style={styles.placeName}>{item.place.name}</RNText>
        <View style={styles.categoryBadge}>
          <RNText style={styles.categoryText}>{item.place.category}</RNText>
        </View>
      </View>

      {item.place.description && (
        <RNText style={styles.placeDescription} numberOfLines={2}>
          {item.place.description}
        </RNText>
      )}

      <View style={styles.placeFooter}>
        <View style={styles.ratingContainer}>
          <RNText style={styles.votes}>👍 {item.place.upVotes}</RNText>
          <RNText style={styles.votes}>👎 {item.place.downVotes}</RNText>
        </View>
        <RNText style={styles.address}>{item.place.address}</RNText>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Search Input */}
      <TextInput
        label="Search places"
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Enter place name or description"
        style={styles.searchInput}
        mode="outlined"
      />

      {/* Sort Options */}
      <View style={styles.section}>
        <RNText style={styles.sectionTitle}>Sort By</RNText>
        <View style={styles.sortButtons}>
          {(['distance', 'rating', 'newest'] as const).map(option => (
            <Button
              key={option}
              mode={sortBy === option ? 'contained' : 'outlined'}
              onPress={() => setSortBy(option)}
              style={styles.sortButton}
              buttonColor={sortBy === option ? '#FF6B6B' : undefined}>
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </Button>
          ))}
        </View>
      </View>

      {/* Category Filters */}
      <View style={styles.section}>
        <RNText style={styles.sectionTitle}>Categories</RNText>
        {CATEGORIES.map(category => (
          <View key={category.id} style={styles.categoryCheckbox}>
            <Checkbox
              status={selectedCategories.includes(category.id) ? 'checked' : 'unchecked'}
              onPress={() => toggleCategory(category.id)}
              color="#FF6B6B"
            />
            <RNText style={styles.categoryLabel}>{category.label}</RNText>
          </View>
        ))}
      </View>

      {/* Radius Slider */}
      <View style={styles.section}>
        <RNText style={styles.sectionTitle}>Radius: {radius} km</RNText>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={50}
          value={radius}
          onValueChange={setRadius}
          step={1}
        />
      </View>

      {/* Clear Filters Button */}
      <Button
        mode="outlined"
        onPress={clearFilters}
        style={styles.clearButton}
        textColor="#FF6B6B">
        Clear All Filters
      </Button>

      {/* Results */}
      <View style={styles.resultsSection}>
        <RNText style={styles.resultsTitle}>
          Results ({filteredResults.length})
        </RNText>

        {filteredResults.length > 0 ? (
          <FlatList
            data={filteredResults}
            renderItem={renderPlaceCard}
            keyExtractor={item => item.place.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.noResults}>
            <RNText style={styles.noResultsText}>No places found</RNText>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
    padding: 15,
  },
  searchInput: {
    marginBottom: 20,
    backgroundColor: '#FFF',
  },
  section: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  sortButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  sortButton: {
    flex: 1,
    borderRadius: 6,
  },
  categoryCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  categoryLabel: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  slider: {
    height: 40,
  },
  clearButton: {
    marginBottom: 20,
    borderColor: '#FF6B6B',
  },
  resultsSection: {
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 20,
  },
  placeCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  placeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  placeName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: '#FFE5E5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  placeDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  placeFooter: {
    gap: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  votes: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  address: {
    fontSize: 11,
    color: '#999',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 14,
    color: '#999',
  },
});
