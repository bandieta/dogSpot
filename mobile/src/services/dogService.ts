import { db, storage } from '../config/firebase';
import { collection, addDoc, getDocs, getDoc, doc, updateDoc, query, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Dog } from '../types';

// Add new dog
export const addDog = async (userId: string, dogData: Omit<Dog, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'dogs'), {
      ...dogData,
      userId,
      createdAt: new Date(),
    });
    return { id: docRef.id, ...dogData, createdAt: new Date() };
  } catch (error) {
    console.error('Add dog error:', error);
    throw error;
  }
};

// Get user's dogs
export const getUserDogs = async (userId: string): Promise<Dog[]> => {
  try {
    const q = query(collection(db, 'dogs'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Dog[];
  } catch (error) {
    console.error('Get user dogs error:', error);
    throw error;
  }
};

// Get single dog
export const getDog = async (dogId: string): Promise<Dog | null> => {
  try {
    const docSnapshot = await getDoc(doc(db, 'dogs', dogId));
    if (docSnapshot.exists()) {
      return {
        id: docSnapshot.id,
        ...docSnapshot.data(),
      } as Dog;
    }
    return null;
  } catch (error) {
    console.error('Get dog error:', error);
    throw error;
  }
};

// Update dog
export const updateDog = async (dogId: string, data: Partial<Dog>) => {
  try {
    await updateDoc(doc(db, 'dogs', dogId), data);
  } catch (error) {
    console.error('Update dog error:', error);
    throw error;
  }
};

// Upload dog photo
export const uploadDogPhoto = async (userId: string, dogId: string, uri: string) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    const storageRef = ref(storage, `dogs/${userId}/${dogId}/${Date.now()}`);
    await uploadBytes(storageRef, blob);
    const photoURL = await getDownloadURL(storageRef);
    return photoURL;
  } catch (error) {
    console.error('Upload dog photo error:', error);
    throw error;
  }
};
