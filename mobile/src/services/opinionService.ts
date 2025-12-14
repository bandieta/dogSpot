import { db, storage } from '../config/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Opinion } from '../types';

// Add opinion/review
export const addOpinion = async (userId: string, opinion: Omit<Opinion, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'opinions'), {
      ...opinion,
      userId,
      createdAt: new Date(),
    });
    return { id: docRef.id, ...opinion, createdAt: new Date() };
  } catch (error) {
    console.error('Add opinion error:', error);
    throw error;
  }
};

// Get opinions for a place
export const getPlaceOpinions = async (placeId: string): Promise<Opinion[]> => {
  try {
    const q = query(collection(db, 'opinions'), where('placeId', '==', placeId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Opinion[];
  } catch (error) {
    console.error('Get place opinions error:', error);
    throw error;
  }
};

// Get user's opinions
export const getUserOpinions = async (userId: string): Promise<Opinion[]> => {
  try {
    const q = query(collection(db, 'opinions'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Opinion[];
  } catch (error) {
    console.error('Get user opinions error:', error);
    throw error;
  }
};

// Upload opinion photo
export const uploadOpinionPhoto = async (userId: string, placeId: string, uri: string) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    const storageRef = ref(storage, `opinions/${userId}/${placeId}/${Date.now()}`);
    await uploadBytes(storageRef, blob);
    const photoURL = await getDownloadURL(storageRef);
    return photoURL;
  } catch (error) {
    console.error('Upload opinion photo error:', error);
    throw error;
  }
};
