# DogSpot - Dog-Friendly Places Finder

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase-FF6B6B?style=flat&logo=firebase&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)

A cross-platform mobile and web application that helps dog owners discover, share, and rate dog-friendly locations.

## 📱 Platform Support

- **Android** (React Native via Expo) - ✅ Primary focus
- **iOS** (React Native via Expo) - 🔄 Coming soon  
- **Web** (React Native Web) - 📐 Responsive design

## 🎯 Features

### Authentication
- ✅ Phone number + SMS OTP verification
- ✅ Google Sign-In
- ✅ Facebook Login
- ✅ Email signup
- ✅ Session persistence

### Dog Profiles
- ✅ Create multiple dog profiles
- ✅ Add photo, breed, birth date
- ✅ Profile editing
- ✅ Photo storage in Firebase

### Place Discovery
- ✅ Interactive map view
- ✅ Filter by category (parks, restaurants, hotels, etc.)
- ✅ Search nearby places
- ✅ Place details view

### Community Engagement
- ✅ Vote on places (up/down)
- ✅ Add opinions/reviews with photos
- ✅ Rate places (1-5 stars)
- ✅ View other users' opinions

## 🚀 Quick Start

### Prerequisites
```bash
# Install Node.js 16+
# Install Expo CLI
npm install -g expo-cli
```

### Setup

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Add your Firebase credentials to .env.local
# Run the app
npm start
```

### Run on Device

```bash
npm run android      # Android emulator/device
npm run ios         # iOS simulator
npm run web         # Web browser
```

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
├── screens/         # Screen implementations
│   ├── LoginScreen.tsx
│   ├── PhoneSignupScreen.tsx
│   ├── PhoneVerificationScreen.tsx
│   └── DogProfileSetupScreen.tsx
├── navigation/      # Navigation setup
├── services/        # Firebase services
│   ├── authService.ts
│   ├── dogService.ts
│   ├── placeService.ts
│   └── opinionService.ts
├── store/          # Redux Toolkit
│   └── slices/
├── types/          # TypeScript interfaces
├── config/         # Configuration
├── utils/          # Helper functions
├── hooks/          # Custom hooks
└── App.tsx         # Root component
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native, Expo, React Native Web |
| Language | TypeScript |
| State | Redux Toolkit |
| Navigation | React Navigation |
| UI | React Native Paper |
| Maps | Google Maps API |
| Backend | Firebase (Auth, Firestore, Storage) |
| Testing | Jest, React Testing Library |

## 📚 Documentation

- **Setup Guide**: See [SETUP.md](./SETUP.md) for detailed setup instructions
- **Project Specification**: See [../../PROJECT_PROMPT.md](../../PROJECT_PROMPT.md) for full feature specifications
- **API Services**: See `src/services/` for API documentation

## 🔐 Environment Variables

Required variables (copy from `.env.example` to `.env.local`):

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=...
EXPO_PUBLIC_FACEBOOK_APP_ID=...
```

## 🚦 Development Roadmap

### Phase 1 (In Progress) ✅
- [x] Project setup and scaffolding
- [x] Authentication system
- [x] Dog profile management
- [x] Service layer implementation
- [x] Navigation structure
- [x] Base UI screens

### Phase 2 (Next) 🔄
- [ ] Map integration
- [ ] Place listing and search
- [ ] Advanced filtering
- [ ] Opinion/review system polish
- [ ] iOS support

### Phase 3 (Future) 📋
- [ ] Web version optimization
- [ ] User profiles
- [ ] Social features (follow, notifications)
- [ ] Admin dashboard
- [ ] Analytics

## 🐛 Troubleshooting

### Build Issues
```bash
npm run clean          # Clean build cache
npm install            # Reinstall dependencies
npm start --clear      # Clear Expo cache
```

### Firebase Connection
- Verify `.env.local` credentials
- Check Firebase security rules
- Ensure authentication methods are enabled

### Android Emulator
```bash
emulator -list-avds    # List available emulators
emulator -avd <name>   # Start specific emulator
```

## 📖 Learning Resources

- [Expo Documentation](https://docs.expo.dev)
- [Firebase Guides](https://firebase.google.com/docs)
- [React Navigation](https://reactnavigation.org)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 📝 Development Guidelines

- Use TypeScript for type safety
- Follow functional component patterns with hooks
- Keep components under 300 lines
- Write descriptive commit messages
- Test on both Android and iOS before committing

## 📄 License

Proprietary - All rights reserved

---

**Created:** December 14, 2025  
**Status:** In Active Development - Phase 1
