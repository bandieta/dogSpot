# Firebase Configuration Setup - Step-by-Step Guide

## Overview
This guide walks you through configuring Firebase for the DogSpot mobile app. The configuration process takes about 20-30 minutes and is required for the app to function.

---

## Part 1: Create Firebase Project (5 minutes)

### Steps:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Add Project"**
3. Enter project name: `dogspot-app`
4. Uncheck "Enable Google Analytics" (optional)
5. Click **"Create Project"**
6. Wait for project to initialize (~30 seconds)

### What you'll see:
- New project dashboard with options for adding apps
- Firebase services in the left sidebar

**Status:** Firebase project created ✓

---

## Part 2: Add Web App to Firebase (5 minutes)

### Steps:
1. In Firebase project dashboard, click **"Add app"** (or the `</>` Web icon)
2. Select **"Web"**
3. Enter app name: `DogSpot Mobile`
4. Check "Also set up Firebase Hosting" (optional)
5. Click **"Register app"**
6. Firebase will display your config object

### Copy Your Firebase Credentials:
You'll see something like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD1234567890...",
  authDomain: "dogspot-app.firebaseapp.com",
  projectId: "dogspot-app",
  storageBucket: "dogspot-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### Add to .env.local:
1. Open `/Users/michal/Desktop/dogSpot/mobile/.env.local`
2. Replace the placeholders with your Firebase credentials:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyD1234567890...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=dogspot-app.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=dogspot-app
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=dogspot-app.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

3. Save the file

**Status:** Firebase credentials added to .env.local ✓

---

## Part 3: Enable Authentication Methods (10 minutes)

### Go to Authentication:
1. In Firebase Console left sidebar → **"Authentication"**
2. Click **"Get Started"**
3. You'll see the "Sign-in method" tab

### Enable Phone Authentication:
1. Click **"Phone"** provider
2. Toggle **"Enable"**
3. For testing: Add test phone numbers if needed
4. Click **"Save"**

### Enable Email/Password:
1. Click **"Email/Password"** provider
2. Toggle **"Enable"**
3. Click **"Save"**

### Enable Google Sign-In:
1. Click **"Google"** provider
2. Toggle **"Enable"**
3. Enter your project name in "Project name for consent screen"
4. Enter your email
5. Click **"Save"**
6. (Note: Full Google OAuth setup described below)

**Status:** Basic authentication methods enabled ✓

---

## Part 4: Set Up Firestore Database (5 minutes)

### Create Database:
1. In Firebase Console left sidebar → **"Firestore Database"**
2. Click **"Create Database"**
3. Select **"Production mode"** (start in production)
4. Choose region closest to your users (e.g., `us-central1`)
5. Click **"Create"**

### Initial Setup:
- Database will initialize (~30 seconds)
- You'll see an empty database with a Rules tab

### Add Firestore Security Rules:
1. Click the **"Rules"** tab at the top
2. Replace all content with this ruleset:

```firestore
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profiles - read/write only own user doc
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Dogs - anyone authenticated can read, user can create/edit their own
    match /dogs/{docId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Places - anyone can read, authenticated can create
    match /places/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }
    
    // User votes - read all, create/edit/delete own
    match /userVotes/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Opinions/Reviews - read all, create/edit/delete own
    match /opinions/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

3. Click **"Publish"**

**Status:** Firestore database created with security rules ✓

---

## Part 5: Set Up Cloud Storage (5 minutes)

### Create Storage Bucket:
1. In Firebase Console left sidebar → **"Storage"**
2. Click **"Get Started"**
3. Accept the default security rules for now
4. Choose region (same as Firestore recommended)
5. Click **"Done"**

### Add Storage Security Rules:
1. Click the **"Rules"** tab
2. Replace all content with:

```
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    
    // Dogs - authenticated users can read, write to own folder
    match /dogs/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Places - anyone can read, authenticated can write to own folder
    match /places/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
    
    // Opinions - anyone can read, authenticated can write to own folder
    match /opinions/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

**Status:** Cloud Storage configured ✓

---

## Part 6: Google Maps API Setup (Optional but Recommended - 5 minutes)

### Enable Google Maps APIs:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Make sure your Firebase project is selected (dropdown at top)
3. Go to **"APIs & Services"** → **"Library"**
4. Search for **"Maps SDK for Android"**
5. Click **"Enable"**
6. Search for **"Maps SDK for iOS"**
7. Click **"Enable"**

### Get Maps API Key:
1. Go to **"Credentials"** (left sidebar)
2. Click **"Create Credentials"** → **"API Key"**
3. Copy the new API Key
4. Add to `.env.local`:

```env
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyD...
```

### Restrict API Key (recommended):
1. In the API Key details, click **"Restrict key"**
2. Under "API restrictions", select "Maps SDK for Android"
3. Add SHA-1 fingerprint (see Android setup below)
4. Click **"Save"**

**Status:** Google Maps API configured ✓

---

## Part 7: Google Sign-In Setup (Optional - 10 minutes)

### Get Google OAuth Credentials:
1. In [Google Cloud Console](https://console.cloud.google.com)
2. Go to **"Credentials"**
3. Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
4. Select **"Web application"**
5. Name it: `DogSpot Web`
6. Add authorized redirect URIs:
   - `http://localhost:8081`
   - `http://localhost:19006`
7. Click **"Create"**
8. Copy the **Client ID** and add to `.env.local`:

```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=123456789-web.apps.googleusercontent.com
```

### For iOS:
1. Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
2. Select **"iOS"**
3. Get your app's iOS bundle ID from `app.json` or Xcode
4. Copy the **Client ID**:

```env
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=123456789-ios.apps.googleusercontent.com
```

### For Android:
1. Click **"Create Credentials"** → **"OAuth 2.0 Client ID"**
2. Select **"Android"**
3. Get SHA-1 fingerprint:
   ```bash
   cd /Users/michal/Desktop/dogSpot/mobile
   npm run get-fingerprint
   ```
4. If that doesn't work, use Expo:
   ```bash
   npx eas build:fingerprint
   ```
5. Enter the SHA-1 fingerprint in Google Cloud Console
6. Copy the **Client ID**:

```env
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=123456789-android.apps.googleusercontent.com
```

**Status:** Google Sign-In configured ✓

---

## Part 8: Verify Your Configuration

### Check .env.local File:
Open `/Users/michal/Desktop/dogSpot/mobile/.env.local` and verify all values are filled in (no placeholder values like `your_api_key_here`):

```env
# Should look like this (with real values):
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyD1234567890...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=dogspot-app.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=dogspot-app
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=dogspot-app.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyD...
# (other values as available)
```

### Restart Development Server:
```bash
cd /Users/michal/Desktop/dogSpot/mobile

# Stop any running server (Ctrl+C)
# Then start fresh:
npm start

# Or for Android:
npm run android

# Or for iOS:
npm run ios
```

---

## Part 9: Test Authentication (5 minutes)

### Test Phone Login:
1. Run the app
2. Go to login screen
3. Enter a test phone number (e.g., +1-555-0000-1234)
4. You should receive an OTP
5. Verify the code

### Test Firestore Integration:
1. After login, add a dog profile
2. Go to Firebase Console → Firestore Database
3. You should see a new document in the `dogs` collection
4. Verify data is being written correctly

### Test Cloud Storage:
1. Upload a dog photo
2. Go to Firebase Console → Storage
3. You should see uploaded image in `/dogs/{userId}/` folder

---

## Troubleshooting

### "Invalid API Key" Error
- [ ] Check `.env.local` file exists
- [ ] Verify all Firebase credentials are correct
- [ ] Make sure API Key restrictions allow Firestore/Auth APIs
- [ ] Restart development server after changing `.env.local`

### Phone Verification Not Working
- [ ] Verify "Phone" is enabled in Firebase Authentication
- [ ] Check phone number includes country code (+1, +44, etc.)
- [ ] For testing, add test phone numbers in Firebase Auth settings

### Firestore Reads/Writes Fail
- [ ] Check security rules are published (green checkmark)
- [ ] Verify user is authenticated (check auth state)
- [ ] Check data exists in the collection you're querying
- [ ] Look at "Logs" in Cloud Console for error details

### Storage Upload Fails
- [ ] Verify Cloud Storage bucket exists
- [ ] Check security rules allow authenticated writes
- [ ] Verify storage path matches security rules (format: `/dogs/{userId}/...`)
- [ ] Check file size isn't too large

### Maps Not Showing
- [ ] Verify Google Maps API is enabled in Google Cloud Console
- [ ] Check `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` is correct in `.env.local`
- [ ] Restart development server
- [ ] On Android: Verify SHA-1 fingerprint matches in Google Cloud

---

## Configuration Checklist

- [ ] Firebase project created
- [ ] Web app added to Firebase
- [ ] Firebase credentials in `.env.local`
- [ ] Phone authentication enabled
- [ ] Email/Password authentication enabled
- [ ] Google Sign-In enabled (optional)
- [ ] Firestore database created
- [ ] Firestore security rules published
- [ ] Cloud Storage bucket created
- [ ] Cloud Storage security rules published
- [ ] Google Maps API enabled and key added (optional)
- [ ] Development server restarted
- [ ] Test login works
- [ ] Test data write to Firestore works
- [ ] Test photo upload works

---

## Next Steps

Once Firebase is configured:

1. **Run the App:**
   ```bash
   cd /Users/michal/Desktop/dogSpot/mobile
   npm start
   # Then press 'a' for Android or 'i' for iOS
   ```

2. **Test All Features:**
   - Phone login
   - Dog profile creation
   - Photo uploads
   - Place discovery
   - Reviews/opinions

3. **Deploy to Production** (later):
   - Update security rules to be more restrictive
   - Set up Firebase project quotas and monitoring
   - Configure custom email templates for auth

---

## Support

- [Firebase Documentation](https://firebase.google.com/docs)
- [Expo Firebase Guide](https://docs.expo.dev/guides/using-firebase/)
- [Google Cloud Console](https://console.cloud.google.com)
- [Firebase Console](https://console.firebase.google.com)

For issues, check the browser console and Firebase Cloud Console logs for detailed error messages.

---

**Configuration Time Estimate:** 30-45 minutes
**Status:** Ready to configure Firebase
