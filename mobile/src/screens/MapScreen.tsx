import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setPlaces, setSelectedPlace } from '../store/slices/placesSlice';
import { getAllPlaces, getPlace } from '../services/placeService';
import { Button } from 'react-native-paper';

interface LocationType {
  latitude: number;
  longitude: number;
}

export const MapScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { places, selectedPlace } = useSelector((state: RootState) => state.places);
  const [userLocation, setUserLocation] = useState<LocationType | null>(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<MapView>(null);

  // Request location permission and get user location
  useEffect(() => {
    const getUserLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.warn('Location permission denied');
          setLoading(false);
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const userLoc = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setUserLocation(userLoc);

        // Animate to user location
        if (mapRef.current) {
          mapRef.current.animateToRegion(
            {
              ...userLoc,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            },
            1000
          );
        }
      } catch (error) {
        console.error('Location error:', error);
      } finally {
        setLoading(false);
      }
    };

    getUserLocation();
  }, []);

  // Load places from Firestore
  useEffect(() => {
    const loadPlaces = async () => {
      try {
        const placesData = await getAllPlaces();
        dispatch(setPlaces(placesData));
      } catch (error) {
        console.error('Load places error:', error);
      }
    };

    loadPlaces();
  }, [dispatch]);

  const handleMarkerPress = async (placeId: string) => {
    try {
      const place = await getPlace(placeId);
      if (place) {
        dispatch(setSelectedPlace(place));
        // Navigate to place details
        navigation.navigate('PlaceDetails', { placeId });
      }
    } catch (error) {
      console.error('Place details error:', error);
    }
  };

  const handleRecenterMap = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          ...userLocation,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
        1000
      );
    }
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
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: userLocation?.latitude || 40.7128,
          longitude: userLocation?.longitude || -74.006,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}>
        {/* User location marker */}
        {userLocation && (
          <Marker
            coordinate={userLocation}
            title="Your Location"
            pinColor="#4CAF50">
            <View style={styles.userMarker} />
          </Marker>
        )}

        {/* Place markers */}
        {places.map(place => (
          <Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.name}
            description={place.category}
            pinColor={getCategoryColor(place.category)}
            onPress={() => handleMarkerPress(place.id)}>
            <View style={[styles.placeMarker, { backgroundColor: getCategoryColor(place.category) }]}>
              <Text style={styles.markerText}>
                {place.upVotes > 0 ? '⬆' : place.downVotes > 0 ? '⬇' : '📍'}
              </Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Recenter button */}
      <Button
        mode="contained"
        onPress={handleRecenterMap}
        style={styles.recenterButton}
        buttonColor="#FF6B6B"
        icon="crosshairs-gps">
        Center
      </Button>

      {/* Search button */}
      <Button
        mode="contained"
        onPress={() => navigation.navigate('Search')}
        style={styles.searchButton}
        buttonColor="#FF6B6B">
        Search Places
      </Button>
    </View>
  );
};

const getCategoryColor = (category: string): string => {
  const colors: { [key: string]: string } = {
    wybieg: '#4CAF50', // Green
    wybieg_zamkniety: '#2196F3', // Blue
    restauracja: '#FF9800', // Orange
    hotel: '#9C27B0', // Purple
    inne: '#795548', // Brown
  };
  return colors[category] || '#FF6B6B';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F5',
  },
  userMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4CAF50',
    borderWidth: 3,
    borderColor: '#fff',
  },
  placeMarker: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  markerText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  recenterButton: {
    position: 'absolute',
    bottom: 80,
    right: 15,
    borderRadius: 25,
  },
  searchButton: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    borderRadius: 8,
  },
});

import { Text } from 'react-native';
