import { User } from '../types';

// DEV MODE: Mock auth service - Firebase disabled for local testing
const DEV_MODE = true;

// Mock user for development
const mockUser = {
  uid: 'dev-user-123',
  email: 'dev@test.com',
  phone: '+1234567890',
  displayName: 'Dev User',
  photoURL: '',
  createdAt: new Date(),
};

// Store mock user data locally
const mockUserData = new Map<string, User>();

// Create user account with email
export const signUpWithEmail = async (email: string, phone: string) => {
  if (DEV_MODE) {
    console.log('[DEV] Sign up with email:', email);
    const user = { ...mockUser, email, phone };
    mockUserData.set(mockUser.uid, user);
    return { uid: mockUser.uid, email };
  }
  throw new Error('Firebase auth disabled');
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  if (DEV_MODE) {
    console.log('[DEV] Sign in with email:', email);
    const user = { ...mockUser, email };
    mockUserData.set(mockUser.uid, user);
    return { uid: mockUser.uid, email };
  }
  throw new Error('Firebase auth disabled');
};

// Phone authentication - send verification code
export const sendPhoneVerification = async (phoneNumber: string) => {
  if (DEV_MODE) {
    console.log('[DEV] Phone verification sent to:', phoneNumber);
    return 'dev-verification-id-123';
  }
  throw new Error('Firebase auth disabled');
};

// Phone authentication - verify code and sign in
export const verifyPhoneCode = async (verificationId: string, code: string) => {
  if (DEV_MODE) {
    console.log('[DEV] Phone code verified:', code);
    const user = { ...mockUser, phone: '+1234567890' };
    mockUserData.set(mockUser.uid, user);
    return { uid: mockUser.uid, phoneNumber: '+1234567890' };
  }
  throw new Error('Firebase auth disabled');
};

// Sign out
export const signOutUser = async () => {
  if (DEV_MODE) {
    console.log('[DEV] User signed out');
    mockUserData.clear();
    return;
  }
  throw new Error('Firebase auth disabled');
};

// Get current user data from Firestore
export const getCurrentUserData = async (uid: string): Promise<User | null> => {
  if (DEV_MODE) {
    console.log('[DEV] Getting user data for:', uid);
    return mockUserData.get(uid) || mockUser;
  }
  throw new Error('Firebase auth disabled');
};

// Update user profile
export const updateUserProfile = async (uid: string, data: Partial<User>) => {
  if (DEV_MODE) {
    console.log('[DEV] Updating user profile:', data);
    const currentUser = mockUserData.get(uid) || mockUser;
    const updatedUser = { ...currentUser, ...data };
    mockUserData.set(uid, updatedUser);
    return;
  }
  throw new Error('Firebase auth disabled');
};
