# Phase 2 Screens Quick Reference

## Screen Overview

### 1. MapScreen ✅ (Previously Created)
**File:** `src/screens/MapScreen.tsx`
**Navigation:** Tab - first tab in bottom navigation
**Purpose:** Display interactive map with dog-friendly places

**Features:**
- Google Maps integration with user location
- Color-coded place markers by category
- Recenter to user location button
- Place marker icons showing vote status (⬆/⬇/📍)
- Navigate to SearchScreen and PlaceDetails

**Redux Used:** `places`, `auth` state
**Services Used:** `getPlace()` from placeService

---

### 2. SearchScreen ✅ (Previously Created)
**File:** `src/screens/SearchScreen.tsx`
**Navigation:** Tab - second tab in bottom navigation
**Purpose:** Search and filter places with multiple criteria

**Features:**
- Text search input
- 5 category checkboxes (park open/enclosed, restaurant, hotel, other)
- Radius slider (1-50 km)
- Sort options (distance, rating, newest)
- Clear filters button
- FlatList of filtered results
- Navigate to PlaceDetails on result tap

**Redux Used:** `places` state
**Services Used:** None directly (filtering done locally)

---

### 3. PlaceDetailsScreen ✅ (Previously Created)
**File:** `src/screens/PlaceDetailsScreen.tsx`
**Navigation:** Stack screen (navigated from Map/Search)
**Purpose:** Display comprehensive place information and reviews

**Features:**
- Photo carousel at top
- Place information section (name, category, address, etc.)
- Voting section (up/down buttons, rating calculation)
- Reviews section with star ratings and photos
- Add Opinion button
- View on Map button
- Average rating display

**Redux Used:** `selectedPlace`, `auth` state
**Services Used:** `getPlace()`, `getPlaceOpinions()`, `votePlace()`

---

### 4. MyDogsScreen ✅ (NEW)
**File:** `src/screens/MyDogsScreen.tsx`
**Navigation:** Tab - third tab in bottom navigation
**Purpose:** Display and manage user's dogs

**Features:**
- FlatList of user's dogs
- Dog photo, name, breed, age, birth date
- Edit button (pencil icon)
- Delete button (trash icon) with confirmation dialog
- Add Dog button (top right)
- Selected dog highlighted with border
- Empty state when no dogs
- Age calculation from birth date

**Redux Used:** `dogs`, `selectedDog`
**Services Used:** `getUserDogs()`, delete logic stub
**Navigation:** Links to AddDog, EditDog screens (TODO)

---

### 5. ProfileScreen ✅ (NEW)
**File:** `src/screens/ProfileScreen.tsx`
**Navigation:** Tab - fourth tab in bottom navigation
**Purpose:** User profile and settings

**Features:**
- Profile header with avatar, name, email/phone
- Edit Profile button
- Account Settings section:
  - Edit Profile
  - Change Password
  - Notifications
- Preferences section:
  - Theme
  - Language
- Help & Support section:
  - FAQ
  - Contact Support
  - Privacy Policy
  - Terms of Service
- About section (app name, version)
- Sign Out button with confirmation dialog

**Redux Used:** `auth` state
**Services Used:** `signOut()` from authService
**Navigation:** Links to various settings screens (TODO)

---

### 6. AddOpinionScreen ✅ (NEW)
**File:** `src/screens/AddOpinionScreen.tsx`
**Navigation:** Modal/Stack screen (navigated from PlaceDetailsScreen)
**Purpose:** Add review/opinion to a place

**Features:**
- Review header with place name
- 5-star rating selector (visual star feedback)
- Dog selection dropdown via dialog
- Comment text input (multiline, character counter)
- Photo upload button (expo-image-picker)
- Image thumbnails with remove option
- Submit and Cancel buttons
- Form validation

**Redux Used:** `selectedDog`, `auth` state
**Services Used:** `addOpinion()` from opinionService
**Parameters:** `placeId`, `placeName` (from route)

---

## Navigation Flow

```
App Root
├── Auth State = False
│   └── AuthNavigator
│       ├── LoginScreen
│       ├── PhoneSignupScreen
│       ├── PhoneVerificationScreen
│       └── DogProfileSetupScreen
│
└── Auth State = True
    └── AppNavigator (Stack)
        ├── MainTabs (Tab Navigator)
        │   ├── Map Tab → MapScreen
        │   ├── Search Tab → SearchScreen
        │   ├── Dogs Tab → MyDogsScreen
        │   └── Profile Tab → ProfileScreen
        │
        ├── PlaceDetails (Modal Stack)
        │   └── PlaceDetailsScreen
        │       └── Can navigate to AddOpinion
        │
        └── AddOpinion (Modal)
            └── AddOpinionScreen
```

---

## Screen Navigation Examples

### Navigate Between Tabs
```typescript
// From any screen to another tab
navigation.navigate('Map');
navigation.navigate('Search');
navigation.navigate('Dogs');
navigation.navigate('Profile');
```

### Navigate to Detail Screens
```typescript
// From MapScreen/SearchScreen to PlaceDetails
navigation.navigate('PlaceDetails', { placeId: place.id });

// From PlaceDetailsScreen to AddOpinion
navigation.navigate('AddOpinion', { 
  placeId: placeId,
  placeName: selectedPlace.name 
});
```

### Go Back
```typescript
navigation.goBack();
```

---

## Redux State Usage

### Auth State
```typescript
const user = useSelector((state: RootState) => state.auth.user);
const userId = useSelector((state: RootState) => state.auth.user?.uid);
const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
```

### Dogs State
```typescript
const { dogs, selectedDog } = useSelector((state: RootState) => state.dogs);
dispatch(setDogs(dogsData));
dispatch(setSelectedDog(dog));
```

### Places State
```typescript
const { places, selectedPlace } = useSelector((state: RootState) => state.places);
dispatch(setSelectedPlace(place));
dispatch(setFilter({ categories: [...], radius: number }));
```

---

## Service Method Usage

### Dog Service
```typescript
import { getUserDogs } from '../services/dogService';

const dogsData = await getUserDogs(userId);
```

### Place Service
```typescript
import { getPlace, votePlace } from '../services/placeService';

const place = await getPlace(placeId);
await votePlace(userId, placeId, 'up');
```

### Opinion Service
```typescript
import { getPlaceOpinions, addOpinion } from '../services/opinionService';

const opinions = await getPlaceOpinions(placeId);
await addOpinion({
  placeId,
  userId,
  dogId,
  rating,
  comment,
  images: [],
  createdAt: new Date().toISOString()
});
```

### Auth Service
```typescript
import { signOut } from '../services/authService';

await signOut();
```

---

## To-Do Screens (To be implemented)

- [ ] **AddDogScreen** - Create new dog profile
- [ ] **EditDogScreen** - Modify existing dog
- [ ] **EditProfileScreen** - Update user information
- [ ] **ChangePasswordScreen** - Change password
- [ ] **NotificationSettingsScreen** - Notification preferences
- [ ] **FAQScreen** - FAQ content
- [ ] **ContactSupportScreen** - Support form
- [ ] **PrivacyScreen** - Privacy policy content
- [ ] **TermsScreen** - Terms of service content
- [ ] **ThemeScreen** - Theme selection
- [ ] **LanguageScreen** - Language selection

---

## Testing Checklist

- [ ] MapScreen displays user location and place markers
- [ ] SearchScreen filters work (text, categories, radius, sorting)
- [ ] PlaceDetailsScreen shows place info and reviews
- [ ] MyDogsScreen lists and allows managing dogs
- [ ] ProfileScreen displays user info and settings
- [ ] AddOpinionScreen can submit reviews with photos
- [ ] All navigation routes work correctly
- [ ] Redux state updates propagate to UI
- [ ] Image uploads function properly
- [ ] Permissions are requested correctly

