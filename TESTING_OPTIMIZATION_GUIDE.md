# DogSpot Testing & Optimization Guide

## Overview

This guide covers unit tests, integration tests, component tests, and performance optimization for the DogSpot mobile app.

---

## Part 1: Unit Testing

### Test Structure

```
src/
├── services/
│   └── __tests__/
│       ├── authService.test.ts
│       ├── dogService.test.ts
│       ├── placeService.test.ts
│       └── opinionService.test.ts
├── store/
│   └── __tests__/
│       └── store.test.ts
└── screens/
    └── __tests__/
        └── integration.test.ts
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (auto-rerun on file changes)
npm test -- --watch

# Run tests with coverage report
npm test -- --coverage

# Run specific test file
npm test authService.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="authentication"
```

### Service Tests

#### Authentication Service (`authService.test.ts`)

**What's tested:**
- Phone number validation
- OTP sending and verification
- User account creation
- Password changes
- Logout functionality
- Error handling

**Key test scenarios:**
```typescript
✓ Valid phone number sends OTP
✓ Invalid phone number is rejected
✓ OTP verification creates user account
✓ Password change validates old password
✓ Logout clears user session
✓ Network errors are handled gracefully
```

#### Dog Service (`dogService.test.ts`)

**What's tested:**
- Create dog profiles (CRUD)
- Photo uploads
- Data validation
- Photo cleanup on delete
- Authorization checks

**Key test scenarios:**
```typescript
✓ Dog created with valid data
✓ Missing required fields rejected
✓ Photos uploaded successfully
✓ Only owner can edit/delete dog
✓ Birth date format validated
✓ Dog count limits enforced
```

#### Place Service (`placeService.test.ts`)

**What's tested:**
- Place discovery and search
- Location-based filtering
- Category filtering
- Voting system
- Rating calculations
- Error handling

**Key test scenarios:**
```typescript
✓ Fetch places within radius
✓ Filter by multiple categories
✓ Sort by distance
✓ Sort by rating
✓ Prevent duplicate votes
✓ Update ratings after vote
```

#### Opinion Service (`opinionService.test.ts`)

**What's tested:**
- Opinion/review creation
- Rating validation (1-5)
- Comment length validation
- Photo uploads
- Edit authorization
- Average rating calculations

**Key test scenarios:**
```typescript
✓ Opinion created with valid data
✓ Rating must be 1-5
✓ Comment length 5-500 characters
✓ Photos uploaded with opinion
✓ Only author can edit opinion
✓ Place rating updates on new opinion
```

### Redux Store Tests

**What's tested:**
- Auth state management
- Dog list management
- Place list and filtering
- Selected dog tracking
- Error states

**Key test scenarios:**
```typescript
✓ Initial state is correct
✓ Login action updates user
✓ Logout clears user
✓ Dogs added to state
✓ Dogs filtered correctly
✓ Selected dog tracked
✓ Error messages stored
```

---

## Part 2: Integration Tests

### Component Integration Testing

#### MapScreen Integration

```bash
npm test -- --testNamePattern="MapScreen"
```

**Tests:**
- Map renders with user location
- Place markers display
- Marker tap navigates to details
- Recenter button works
- Filters apply to markers

#### SearchScreen Integration

```bash
npm test -- --testNamePattern="SearchScreen"
```

**Tests:**
- Search input works
- Real-time filtering
- Category filters apply
- Radius filter works
- Results sort correctly

#### PlaceDetailsScreen Integration

```bash
npm test -- --testNamePattern="PlaceDetails"
```

**Tests:**
- Photo carousel works
- Place info displays
- Vote buttons work
- Reviews list shows
- Add opinion button navigates

#### Dog Management Integration

```bash
npm test -- --testNamePattern="DogScreen|AddDogScreen"
```

**Tests:**
- Dog list displays
- Add dog form works
- Edit dog form works
- Delete confirmation shows
- Photos upload correctly

---

## Part 3: Coverage Reports

### Generate Coverage Report

```bash
npm test -- --coverage
```

### Coverage Output

The coverage report shows:
- **Statements**: % of code executed
- **Branches**: % of if/else branches tested
- **Functions**: % of functions called
- **Lines**: % of lines executed

### Current Coverage Target

```
Global threshold:
- Statements: 60%
- Branches: 60%
- Functions: 60%
- Lines: 60%
```

### Improve Coverage

To increase coverage for a specific service:

```bash
npm test -- --coverage --testPathPattern="authService"
```

View detailed report in `coverage/` folder:
```bash
open coverage/lcov-report/index.html
```

---

## Part 4: Performance Optimization

### 1. Image Loading Optimization

**Issue**: Large images slow down map rendering

**Solution**: 
```typescript
// Resize images before upload
const resizeImage = (uri: string) => {
  // Compress to max 1000x1000
  // Target file size: < 500KB
};

// Cache downloaded images
const cacheImage = (url: string) => {
  // Use React Native Image caching
};
```

**Implementation**:
```bash
# Install image optimization library
npm install react-native-image-crop-picker

# Or use Expo ImageManipulator
npm install expo-image-manipulator
```

### 2. Map Rendering Optimization

**Issue**: Too many markers slow down map

**Solution**:
```typescript
// Use clustering for large datasets
import MapCluster from 'react-native-map-clustering';

// Lazy load markers outside viewport
const visibleMarkers = places.filter(p => 
  isWithinBounds(p.location, mapBounds)
);

// Reduce marker complexity
// Remove unnecessary properties from marker objects
```

### 3. Redux Performance

**Issue**: Entire app re-renders on any state change

**Solution**:
```typescript
// Use selectors to prevent unnecessary re-renders
const selectDogs = (state) => state.dogs.dogs;
const useSelectDogs = () => useSelector(selectDogs);

// Memoize components
const DogCard = React.memo(({ dog }) => {...});

// Use useCallback for event handlers
const handleDogSelect = useCallback((dogId) => {
  dispatch(selectDog(dogId));
}, [dispatch]);
```

### 4. Data Fetching Optimization

**Issue**: Fetching all data on app load

**Solution**:
```typescript
// Lazy load data on demand
useEffect(() => {
  if (route.params?.refresh) {
    fetchPlaces();
  }
}, [route.params?.refresh]);

// Cache API responses
const cacheKey = `${category}_${radius}`;
if (cache.has(cacheKey)) {
  return cache.get(cacheKey);
}

// Pagination for large lists
const [page, setPage] = useState(0);
const places = await fetchPlaces(page, pageSize);
```

### 5. Memory Leaks Prevention

**Issue**: Memory leaks from subscriptions

**Solution**:
```typescript
// Clean up subscriptions
useEffect(() => {
  const unsubscribe = onSnapshot(query, (snapshot) => {
    setData(snapshot.docs.map(doc => doc.data()));
  });
  
  return () => unsubscribe(); // Cleanup
}, []);

// Remove event listeners
useEffect(() => {
  const listener = location.watchPositionAsync(updateLocation);
  
  return () => listener.remove();
}, []);
```

### 6. Bundle Size Optimization

**Current size targets:**
- Android APK: < 100MB
- iOS IPA: < 150MB

**Optimization strategies:**
```bash
# Analyze bundle size
npx react-native-bundle-visualizer

# Remove unused dependencies
npm prune

# Use dynamic imports for heavy screens
const HeavyScreen = lazy(() => import('./HeavyScreen'));
```

---

## Part 5: Performance Benchmarks

### Load Time Targets

| Screen | Target | Current |
|--------|--------|---------|
| App Startup | < 3s | TBM* |
| Map Load | < 2s | TBM |
| Search Results | < 1.5s | TBM |
| Photo Upload | < 5s | TBM |
| Place Details | < 1.5s | TBM |

*TBM = To Be Measured

### Memory Usage Targets

| State | Target | Current |
|-------|--------|---------|
| Idle | < 100MB | TBM |
| Map Loaded | < 150MB | TBM |
| All Dogs Loaded | < 120MB | TBM |
| Photo Upload | < 180MB | TBM |

---

## Part 6: E2E Testing (Future Enhancement)

### Using Detox (React Native E2E Testing)

```bash
# Install Detox
npm install detox-cli

# Create E2E tests
detox test e2e/loginFlow.e2e.js --configuration ios.sim.debug

# Run E2E tests
detox test e2e/*.e2e.js
```

### Example E2E Test

```typescript
describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should login with phone number', async () => {
    await element(by.id('phoneInput')).typeText('+1-555-0123456');
    await element(by.id('sendOtpButton')).tap();
    await waitFor(element(by.text('Enter OTP'))).toBeVisible();
  });
});
```

---

## Part 7: Running All Tests

### Complete Test Suite

```bash
# Run all tests with coverage
npm test -- --coverage --verbose

# Run tests and exit (CI mode)
npm test -- --ci --coverage

# Run tests for specific service
npm test -- authService.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="authentication"
```

### Expected Output

```
PASS  src/services/__tests__/authService.test.ts
  AuthService
    Phone Authentication
      ✓ should send OTP for valid phone number (45ms)
      ✓ should reject invalid phone number (12ms)
      ✓ should handle OTP verification (38ms)
    User Account
      ✓ should get current user (22ms)
      ✓ should update user profile (35ms)
      ✓ should change password securely (41ms)
    ...
    
Test Suites: 5 passed, 5 total
Tests:       47 passed, 47 total
Snapshots:   0 total
Time:        12.345 s
```

---

## Part 8: Continuous Integration

### GitHub Actions Setup (Optional)

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test -- --coverage
      - uses: codecov/codecov-action@v3
```

---

## Part 9: Debugging Tests

### Debug Single Test

```bash
# Run in debug mode
node --inspect-brk node_modules/.bin/jest --runInBand authService.test.ts
```

Then open `chrome://inspect` in Chrome.

### Log Assertions

```typescript
it('should do something', () => {
  console.log('Test running');
  expect(value).toBe(expected);
  console.log('Assertion passed');
});
```

---

## Part 10: Documentation

### Test Coverage Map

```
Services (60% coverage target):
├── authService: 65% ✓
├── dogService: 62% ✓
├── placeService: 60% ✓
└── opinionService: 58% ⚠

Redux (70% coverage target):
├── authSlice: 75% ✓
├── dogsSlice: 72% ✓
└── placesSlice: 70% ✓

Components (50% coverage target):
├── MapScreen: 55% ✓
├── SearchScreen: 52% ✓
└── Others: 48% ⚠
```

---

## Summary

### Testing Checklist

- [ ] All unit tests passing (`npm test`)
- [ ] Coverage > 60% globally
- [ ] No memory leaks
- [ ] Image loading optimized
- [ ] Map renders smoothly
- [ ] Bundle size < 100MB
- [ ] App startup < 3s

### Next Steps

1. Run `npm test` to verify setup
2. Check coverage with `npm test -- --coverage`
3. Optimize based on coverage gaps
4. Implement E2E tests (future)
5. Set up CI/CD pipeline (future)

---

**Setup Time**: ~30 minutes
**Ongoing Maintenance**: Weekly review of test results
**Coverage Goal**: 80%+ for production
