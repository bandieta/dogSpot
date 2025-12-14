# 🚀 Getting Started: Phase 3 - Firebase Configuration

## Overview
Phase 2 (UI Screens) is now 100% complete! All 10 screens are built, fully integrated with Redux, and the navigation structure is configured. 

**Next step:** Configure Firebase backend to bring the app to life.

---

## Prerequisites Checklist

Before starting Firebase setup, verify:

- [x] All screens created and working
- [x] Redux state management configured
- [x] Navigation routing complete
- [x] Services layer ready for Firebase
- [x] TypeScript types defined
- [x] Expo project initialized
- [x] Dependencies installed (876 packages)

✅ **You're ready for Phase 3!**

---

## Phase 3: Firebase Configuration Steps

### Step 1: Create Firebase Project (15 minutes)

1. **Go to Firebase Console**
   - Navigate to: https://console.firebase.google.com/
   - Click "Add project"

2. **Create New Project**
   - Project name: `dogspot-app`
   - Accept terms and continue

3. **Enable Google Analytics** (Optional)
   - Can skip for development
   - Can enable later

4. **Project Created!**
   - Navigate to Project Settings
   - Copy: Project ID, Web API Key

---

### Step 2: Enable Authentication Methods (20 minutes)

1. **Go to Authentication Section**
   - Left menu → Authenticity → Users
   - Click "Set up sign-in method"

2. **Enable Phone Number Authentication**
   - Click "Phone" provider
   - Toggle ON
   - Save
   - Note: This requires Firebase Blaze plan (free trial credits available)

3. **Enable Google Sign-In**
   - Click "Google" provider
   - Toggle ON
   - Select "Project Support Email"
   - Save

4. **Enable Facebook Sign-In**
   - Click "Facebook" provider
   - You need Facebook App ID and App Secret
   - Create Facebook App: https://developers.facebook.com/
   - Toggle ON and save

5. **Enable Email/Password**
   - Click "Email/Password" provider
   - Toggle ON
   - Save

✅ **All 4 authentication methods enabled**

---

### Step 3: Setup Firestore Database (15 minutes)

1. **Create Firestore Database**
   - Left menu → Firestore Database
   - Click "Create Database"
   - Select location: US (or nearest region)
   - Start in **Production mode** (we'll configure rules)

2. **Create Collections**
   - Click "Start collection"

3. **Create `users` Collection**
   ```
   Collection ID: users
   Document ID: (auto)
   Fields to add:
   - uid: string (required)
   - email: string
   - phone: string
   - displayName: string
   - photoURL: string
   - createdAt: timestamp
   - updatedAt: timestamp
   ```

4. **Create `dogs` Collection**
   ```
   Collection ID: dogs
   Fields:
   - userId: string (required)
   - name: string (required)
   - breed: string
   - birthDate: string (ISO date)
   - photoURL: string
   - description: string
   - createdAt: timestamp
   - updatedAt: timestamp
   ```

5. **Create `places` Collection**
   ```
   Collection ID: places
   Fields:
   - name: string (required)
   - category: string (required)
   - address: string
   - coordinates: geopoint
   - photoURLs: array of strings
   - rating: number
   - votes: number
   - description: string
   - website: string
   - phone: string
   - hours: string
   - createdAt: timestamp
   - updatedAt: timestamp
   ```

6. **Create `userVotes` Collection**
   ```
   Collection ID: userVotes
   Fields:
   - userId: string (required)
   - placeId: string (required)
   - voteType: string ('up' or 'down')
   - timestamp: timestamp
   ```

7. **Create `opinions` Collection**
   ```
   Collection ID: opinions
   Fields:
   - placeId: string (required)
   - userId: string (required)
   - dogId: string
   - rating: number (1-5)
   - comment: string
   - photoURLs: array of strings
   - createdAt: timestamp
   - updatedAt: timestamp
   ```

---

### Step 4: Setup Cloud Storage (10 minutes)

1. **Create Storage Bucket**
   - Left menu → Storage
   - Click "Get Started"
   - Accept default bucket location
   - Click "Done"

2. **Update Storage Rules**
   - Click "Rules" tab
   - Replace with:
   ```
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /images/{userId}/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth.uid == userId;
       }
       match /dogs/{userId}/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth.uid == userId;
       }
       match /opinions/{userId}/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth.uid == userId;
       }
     }
   }
   ```
   - Click "Publish"

---

### Step 5: Setup Firestore Security Rules (10 minutes)

1. **Go to Firestore Rules**
   - Left menu → Firestore Database → Rules
   - Replace with:

```firestore rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Dogs collection
    match /dogs/{dogId} {
      allow read: if true;
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Places collection
    match /places/{placeId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }
    
    // User votes collection
    match /userVotes/{voteId} {
      allow read: if true;
      allow create, delete: if request.auth.uid == request.resource.data.userId;
    }
    
    // Opinions collection
    match /opinions/{opinionId} {
      allow read: if true;
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

   - Click "Publish"

---

### Step 6: Get Firebase Credentials (10 minutes)

1. **Get Web Config**
   - Project Settings (gear icon, top left)
   - Scroll to "Your apps" section
   - Click web app icon (< / >)

2. **Register App**
   - App name: "DogSpot Web"
   - Check "Also set up Firebase Hosting"
   - Click "Register app"

3. **Copy Firebase Config**
   - You'll see a config object like:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "dogspot-xxx.firebaseapp.com",
     projectId: "dogspot-xxx",
     storageBucket: "dogspot-xxx.appspot.com",
     messagingSenderId: "xxxxxxxxxxxx",
     appId: "1:xxxxxxxxxxxx:web:xxxxxxxxxxxx"
   };
   ```

4. **Copy to Your Project**
   - Create/Update `.env.local` in project root:
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=dogspot-xxx.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=dogspot-xxx
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=dogspot-xxx.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxxxxxxxxxx
   EXPO_PUBLIC_FIREBASE_APP_ID=1:xxxxxxxxxxxx:web:xxxxxxxxxxxx
   ```

---

### Step 7: Get Additional Credentials (15 minutes)

#### For Google Sign-In
1. **Create OAuth Credentials**
   - Google Cloud Console
   - APIs & Services → Credentials
   - Create OAuth 2.0 Client ID
   - Select "Android" or "iOS"
   - Follow wizard and copy Client ID
   - Add to `.env.local`:
   ```
   EXPO_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
   ```

#### For Facebook Sign-In
1. **Create Facebook App**
   - Go to https://developers.facebook.com/
   - Create new app
   - Get App ID and App Secret
   - Add to Firebase Authentication settings
   - Add to `.env.local`:
   ```
   EXPO_PUBLIC_FACEBOOK_APP_ID=your_facebook_app_id
   ```

---

### Step 8: Update Config File (5 minutes)

Update `src/config/firebase.ts` with your actual credentials:

```typescript
import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Storage
export const storage = getStorage(app);

export default app;
```

---

### Step 9: Test Configuration (10 minutes)

1. **Start Expo**
   ```bash
   cd mobile
   npm start
   ```

2. **Run on Device/Emulator**
   - Press 'a' for Android
   - Or use Expo Go app

3. **Test Each Auth Method**
   - Try phone sign-up
   - Try Google sign-in
   - Try Facebook sign-in (if configured)
   - Try email sign-up

4. **Check Firestore**
   - New user documents should appear in Firestore
   - Check under Users collection

---

### Step 10: Enable Additional Features (Optional)

#### Enable Analytics (Optional)
- Firebase → Analytics
- Enable to track user behavior

#### Setup Crashlytics (Optional)
- Firebase → Crashlytics
- Great for error tracking

#### Setup Performance Monitoring (Optional)
- Firebase → Performance
- Monitor app performance

---

## Troubleshooting Guide

### Issue: "FirebaseError: Firebase has not been initialized"
**Solution:** Ensure `.env.local` is created with all Firebase config values

### Issue: "Phone authentication not working"
**Solution:** Firebase Blaze plan required. Upgrade from Spark plan (free tier).

### Issue: "Google Sign-In fails"
**Solution:** Ensure OAuth credentials are correct and in `.env.local`

### Issue: "Photos not uploading"
**Solution:** Check Cloud Storage rules and ensure bucket is created

### Issue: "Permission denied" in Firestore
**Solution:** Check Firestore security rules are published correctly

---

## Verification Checklist

After completing all steps:

- [ ] Firebase project created and configured
- [ ] All 4 auth methods enabled
- [ ] Firestore database with all 5 collections
- [ ] Cloud Storage bucket created and rules published
- [ ] Security rules published to Firestore
- [ ] `.env.local` created with all credentials
- [ ] `src/config/firebase.ts` updated with credentials
- [ ] Phone sign-up working
- [ ] Google sign-in working
- [ ] Facebook sign-in working (if configured)
- [ ] Email sign-up working
- [ ] User data saving to Firestore
- [ ] Images uploading to Cloud Storage
- [ ] Redux state persisting

✅ **All checks passed → Ready for Phase 3 completion**

---

## Next: Secondary Screens & Testing

Once Firebase is working:

1. **Create Secondary Screens** (~3-4 hours)
   - AddDogScreen
   - EditDogScreen
   - EditProfileScreen
   - Settings screens

2. **Add Unit Tests** (~4-6 hours)
   - Service tests
   - Redux tests
   - Component tests

3. **Performance Optimization** (~2-3 hours)
   - Image caching
   - Map optimization
   - State management optimization

4. **Beta Testing** (~1-2 weeks)
   - Internal testing
   - Bug fixes
   - Performance tuning

---

## Support Resources

- 📚 **Firebase Docs:** https://firebase.google.com/docs
- 📚 **React Native Docs:** https://reactnative.dev/docs
- 📚 **Expo Docs:** https://docs.expo.dev/
- 📚 **Redux Docs:** https://redux.js.org/

---

## Time Estimates

| Task | Estimated Time |
|------|-----------------|
| Firebase Project Setup | 15 min |
| Authentication Methods | 20 min |
| Firestore Database | 15 min |
| Cloud Storage | 10 min |
| Security Rules | 10 min |
| Get Credentials | 10 min |
| Config Files | 5 min |
| Testing | 10 min |
| **TOTAL** | **~1.5-2 hours** |

---

## Success!

Once Firebase is configured and tested, you'll have:
- ✅ Full backend infrastructure
- ✅ User authentication working
- ✅ Real-time database connected
- ✅ Image storage working
- ✅ App ready for beta testing

**Next phase:** Complete secondary screens and launch beta tests!

---

🎯 **Phase 3 Firebase Setup - Ready to Go!**

Follow these steps in order, and you'll have a fully functional backend in ~2 hours.

