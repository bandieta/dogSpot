# Firebase Setup Guide for DogSpot

This guide will help you set up Firebase for the DogSpot application.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Enter project name: `dogspot-app` (or your preference)
4. Accept the terms and click "Continue"
5. Disable Google Analytics (optional) and click "Create Project"
6. Wait for project creation to complete

## Step 2: Get Firebase Credentials

1. In Firebase Console, click the settings icon (⚙️) → Project Settings
2. Scroll to "Your apps" section
3. Click "Add app" → Select "Web" (</> icon)
4. Enter app name: `DogSpot Web`
5. Firebase will show you the configuration object like:

```javascript
{
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

6. Copy these values to `.env.local`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

## Step 3: Enable Authentication Methods

### Enable Phone Authentication
1. In Firebase Console, go to "Authentication" → "Sign-in method"
2. Click "Phone"
3. Toggle "Enabled"
4. For development: You can use test phone numbers
5. Save

### Enable Email/Password
1. In "Sign-in method" tab
2. Click "Email/Password"
3. Toggle "Enabled"
4. Save

### Enable Google Sign-In
1. In "Sign-in method" tab
2. Click "Google"
3. Toggle "Enabled"
4. Add project name in public name field
5. Save

For credentials:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your Firebase project
3. Go to "Credentials" (left sidebar)
4. Click "Create Credentials" → "OAuth 2.0 Client ID"
5. Select "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:8081/auth/google/callback`
   - Your production domain when deployed
7. Copy the Client ID to `.env.local`:

```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=YOUR_WEB_CLIENT_ID.apps.googleusercontent.com
```

For Android:
1. Back in Google Cloud Console → Credentials
2. Click "Create Credentials" → "OAuth 2.0 Client ID"
3. Select "Android"
4. Get your app's SHA-1 certificate fingerprint:
   ```bash
   cd mobile
   npm run get-fingerprint  # Or generate with Expo
   ```
5. Enter the SHA-1 fingerprint
6. Copy the Client ID:

```env
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=YOUR_ANDROID_CLIENT_ID
```

### Enable Facebook Login
1. Go to [Facebook Developers](https://developers.facebook.com)
2. Create a new app or use existing
3. Add "Facebook Login" product
4. In "Settings" → "Basic", copy your:
   - App ID
   - App Secret

```env
EXPO_PUBLIC_FACEBOOK_APP_ID=YOUR_APP_ID
```

5. In Firebase Authentication → Google Sign-In settings, paste Facebook App ID

## Step 4: Create Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create Database"
3. Select "Start in production mode"
4. Choose region (closer to your users)
5. Click "Create"

## Step 5: Create Cloud Storage Bucket

1. In Firebase Console, go to "Storage"
2. Click "Get Started"
3. Accept security rules for now (we'll update them)
4. Choose region (same as Firestore is good)
5. Click "Done"

## Step 6: Set Up Firestore Security Rules

In Firebase Console → Firestore Database → Rules tab, replace with:

```firestore
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own user document
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }

    // Allow authenticated users to create dogs, read all dogs
    match /dogs/{docId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }

    // Allow anyone to read places, authenticated to create
    match /places/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.createdBy;
    }

    // User votes - read all, create/update/delete own
    match /userVotes/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }

    // Opinions - read all, create/update/delete own
    match /opinions/{docId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

## Step 7: Set Up Cloud Storage Security Rules

In Firebase Console → Storage → Rules tab, replace with:

```
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    // Allow authenticated users to upload to their own folders
    match /dogs/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    match /places/{userId}/{allPaths=**} {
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

## Step 8: Configure Google Maps API

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your Firebase project
3. Go to "APIs & Services" → "Library"
4. Search for "Maps SDK for Android"
5. Click "Enable"
6. Do same for "Maps SDK for iOS"
7. Go to "Credentials"
8. Find your API Key
9. Add to `.env.local`:

```env
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_MAPS_API_KEY
```

10. Restrict key to Android/iOS apps
11. Add SHA-1 fingerprint for Android verification

## Step 9: Update Environment File

Your `.env.local` should now look like:

```env
# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=dogspot-app.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=dogspot-app
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=dogspot-app.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Google
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=123456789-web.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=123456789-android.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=123456789-ios.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyD...

# Facebook
EXPO_PUBLIC_FACEBOOK_APP_ID=123456789
EXPO_PUBLIC_FACEBOOK_APP_NAME=DogSpot
```

## Step 10: Test Connection

1. Run the app:
   ```bash
   cd /Users/michal/Desktop/dogSpot/mobile
   npm start
   ```

2. On first login, it should:
   - Allow phone verification
   - Create user in Firestore
   - Handle social logins

## Troubleshooting

### "API key not valid" error
- Check Firebase credentials in `.env.local`
- Verify API key restrictions (should allow all APIs during development)

### Phone verification not working
- Ensure "Phone" is enabled in Authentication → Sign-in method
- Check phone number format (should include country code)

### Social login not working
- Verify OAuth credentials are correct
- Check redirect URIs match your app configuration
- For Android: Verify SHA-1 fingerprint is correct

### Storage upload fails
- Check Cloud Storage bucket exists
- Verify security rules allow authenticated uploads
- Check user authentication is complete

### Firestore queries return empty
- Verify security rules allow read access
- Check data was actually written to database
- Verify user is authenticated

## Production Checklist

Before deploying:
- [ ] Update security rules for production
- [ ] Restrict API keys by domain
- [ ] Enable 2FA for Firebase account
- [ ] Set up backups for Firestore
- [ ] Monitor Firebase usage and costs
- [ ] Configure email templates for auth
- [ ] Test all authentication flows
- [ ] Verify CORS settings for web version

## Support

For Firebase documentation: https://firebase.google.com/docs
For Expo Firebase setup: https://docs.expo.dev/guides/using-firebase/

---

Once your `.env.local` is configured, you're ready to run the app!

```bash
cd mobile
npm start
npm run android
```
