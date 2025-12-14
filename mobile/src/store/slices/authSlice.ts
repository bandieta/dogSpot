import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';

// DEV MODE: Auto-login user for testing
const DEV_MODE = true;
const devUser: User = {
  uid: 'dev-user-123',
  email: 'dev@test.com',
  phone: '+1234567890',
  displayName: 'Dev User',
  photoURL: '',
  createdAt: new Date(),
};

const initialState: AuthState = {
  user: DEV_MODE ? devUser : null,
  loading: false,
  error: null,
  isAuthenticated: DEV_MODE,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    signOut: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
});

export const { setLoading, setUser, setError, signOut } = authSlice.actions;
export default authSlice.reducer;
