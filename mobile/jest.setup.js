// Jest setup file
// Configure test environment and mocks

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));

// Mock Firebase
jest.mock('./src/config/firebase', () => ({
  app: {},
  auth: {
    currentUser: null,
  },
  db: {},
  storage: {},
}));

// Mock React Native modules
jest.mock('react-native-paper', () => ({
  ...jest.requireActual('react-native-paper'),
}));

// Mock Expo modules
jest.mock('expo-location', () => ({
  getCurrentPositionAsync: jest.fn(),
  requestForegroundPermissionsAsync: jest.fn(),
}));

jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(),
  launchCameraAsync: jest.fn(),
}));

jest.mock('@react-native-community/datetimepicker', () => ({
  default: jest.fn(),
}));

// Mock Google Maps
jest.mock('@react-native-maps/maps', () => ({
  Marker: () => null,
  MapView: () => null,
}));

// Suppress console warnings in tests
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Non-serializable values were found') ||
        args[0].includes('Cannot spy the replace method') ||
        args[0].includes('The component does not accept'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});
