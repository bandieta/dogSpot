import { db, storage } from '../config/firebase';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  query,
  where,
  GeoPoint,
  limit,
  startAfter,
  QueryConstraint,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Place } from '../types';

// Add new place
export const addPlace = async (userId: string, placeData: Omit<Place, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'places'), {
      ...placeData,
      createdBy: userId,
      upVotes: 0,
      downVotes: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { id: docRef.id, ...placeData, createdAt: new Date(), updatedAt: new Date() };
  } catch (error) {
    console.error('Add place error:', error);
    throw error;
  }
};

// Get all places
export const getAllPlaces = async (): Promise<Place[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'places'));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Place[];
  } catch (error) {
    console.error('Get places error:', error);
    throw error;
  }
};

// Get places by category
export const getPlacesByCategory = async (categories: string[]): Promise<Place[]> => {
  try {
    const constraints: QueryConstraint[] = [where('category', 'in', categories)];
    const q = query(collection(db, 'places'), ...constraints);
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Place[];
  } catch (error) {
    console.error('Get places by category error:', error);
    throw error;
  }
};

// Get single place
export const getPlace = async (placeId: string): Promise<Place | null> => {
  try {
    const docSnapshot = await getDoc(doc(db, 'places', placeId));
    if (docSnapshot.exists()) {
      return {
        id: docSnapshot.id,
        ...docSnapshot.data(),
      } as Place;
    }
    return null;
  } catch (error) {
    console.error('Get place error:', error);
    throw error;
  }
};

// Update place
export const updatePlace = async (placeId: string, data: Partial<Place>) => {
  try {
    await updateDoc(doc(db, 'places', placeId), {
      ...data,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error('Update place error:', error);
    throw error;
  }
};

// Vote on place
export const votePlace = async (userId: string, placeId: string, voteType: 'up' | 'down') => {
  try {
    const voteId = `${userId}-${placeId}`;
    const voteRef = doc(db, 'userVotes', voteId);
    
    // Check if user already voted
    const existingVote = await getDoc(voteRef);
    
    if (existingVote.exists()) {
      // Update existing vote
      const oldVote = existingVote.data().voteType;
      if (oldVote === voteType) {
        // Remove vote
        await updateDoc(voteRef, { voteType: null });
        // Update place vote counts
        const place = await getPlace(placeId);
        if (place) {
          if (voteType === 'up') {
            await updatePlace(placeId, { upVotes: Math.max(0, place.upVotes - 1) });
          } else {
            await updatePlace(placeId, { downVotes: Math.max(0, place.downVotes - 1) });
          }
        }
      } else {
        // Change vote
        const place = await getPlace(placeId);
        if (place) {
          if (oldVote === 'up') {
            await updatePlace(placeId, { upVotes: Math.max(0, place.upVotes - 1) });
          } else if (oldVote === 'down') {
            await updatePlace(placeId, { downVotes: Math.max(0, place.downVotes - 1) });
          }
          if (voteType === 'up') {
            await updatePlace(placeId, { upVotes: place.upVotes + 1 });
          } else {
            await updatePlace(placeId, { downVotes: place.downVotes + 1 });
          }
        }
        await updateDoc(voteRef, { voteType });
      }
    } else {
      // New vote
      await addDoc(collection(db, 'userVotes'), {
        userId,
        placeId,
        voteType,
      });
      const place = await getPlace(placeId);
      if (place) {
        if (voteType === 'up') {
          await updatePlace(placeId, { upVotes: place.upVotes + 1 });
        } else {
          await updatePlace(placeId, { downVotes: place.downVotes + 1 });
        }
      }
    }
  } catch (error) {
    console.error('Vote place error:', error);
    throw error;
  }
};

// Upload place photo
export const uploadPlacePhoto = async (userId: string, placeId: string, uri: string) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    const storageRef = ref(storage, `places/${userId}/${placeId}/${Date.now()}`);
    await uploadBytes(storageRef, blob);
    const photoURL = await getDownloadURL(storageRef);
    return photoURL;
  } catch (error) {
    console.error('Upload place photo error:', error);
    throw error;
  }
};
