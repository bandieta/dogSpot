# DogSpot Mobile App - Setup Guide

## Prerequisites

- Node.js 16+ and npm/yarn
- Expo CLI: `npm install -g expo-cli`
- Android Studio (for Android development) or Xcode (for iOS)
- Firebase project set up

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your Firebase and Google Maps credentials:

```bash
cp .env.example .env.local
```

### 3. Configure Firebase

1. Create a Firebase project at https://firebase.google.com
2. Enable these services:
   - Authentication (Email/Password, Phone, Google, Facebook)
   - Firestore Database
   - Cloud Storage
3. Copy your Firebase config credentials to `.env.local`

### 4. Configure Social Authentication

#### Google Sign-In
- Go to Google Cloud Console
- Create OAuth 2.0 credentials (Web, Android, iOS)
- Add credentials to `.env.local`

#### Facebook Login
- Create a Facebook app at https://developers.facebook.com
- Add Android and iOS app configurations
- Add App ID to `.env.local`

### 5. Run the App

#### Development Mode
```bash
npm start
```

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

#### Web
```bash
npm run web
```

## Project Structure

```
src/
├── components/      # Reusable UI components
├── screens/         # Screen components
├── navigation/      # Navigation configuration
├── services/        # Firebase and API services
├── store/          # Redux store (slices, configuration)
├── types/          # TypeScript interfaces
├── config/         # Firebase configuration
├── utils/          # Utility functions
└── hooks/          # Custom React hooks
```

## Key Features Implemented

### Phase 1 - Authentication
- ✅ Phone number + SMS OTP verification
- ✅ Google Sign-In
- ✅ Facebook Login
- ✅ Email signup (with temporary password)
- ✅ Session persistence with AsyncStorage

### Phase 1 - Dog Profiles
- ✅ Create dog profile with name, breed, birth date
- ✅ Photo upload
- ✅ Multiple dogs per user

### Phase 1 - Places (Backend Ready)
- ✅ Add places with category
- ✅ Vote on places
- ✅ Add opinions/reviews with photos
- ✅ Location-based search

## Next Steps

1. **Complete UI Screens**
   - Map screen with google-maps integration
   - Place listing screen
   - Search and filter UI
   - Dog profile management
   - User profile settings

2. **Implement Core Features**
   - Map navigation and place details
   - Real-time voting updates
   - Image optimization and caching
   - Offline support

3. **Testing & Optimization**
   - Unit tests for services
   - Performance optimization
   - Error handling and logging

## Troubleshooting

### Firebase Connection Issues
- Verify `.env.local` has correct credentials
- Check Firebase Firestore rules are not blocking access
- Ensure Authentication methods are enabled in Firebase Console

### Android Build Issues
- Clear cache: `npm run android --no-cache`
- Update Android SDK to latest version

### iOS Build Issues
- Clear cache: `cd ios && rm -rf Pods && cd ..`
- Run: `npm run ios`

## Documentation

For detailed API documentation and development guidelines, see `../../PROJECT_PROMPT.md`
