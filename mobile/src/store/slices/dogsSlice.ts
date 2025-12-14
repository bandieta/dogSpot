import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DogsState, Dog } from '../../types';

const initialState: DogsState = {
  dogs: [],
  selectedDog: null,
  loading: false,
  error: null,
};

const dogsSlice = createSlice({
  name: 'dogs',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setDogs: (state, action: PayloadAction<Dog[]>) => {
      state.dogs = action.payload;
      state.error = null;
    },
    addDog: (state, action: PayloadAction<Dog>) => {
      state.dogs.push(action.payload);
    },
    updateDog: (state, action: PayloadAction<Dog>) => {
      const index = state.dogs.findIndex(dog => dog.id === action.payload.id);
      if (index !== -1) {
        state.dogs[index] = action.payload;
      }
    },
    setSelectedDog: (state, action: PayloadAction<Dog | null>) => {
      state.selectedDog = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setLoading, setDogs, addDog, updateDog, setSelectedDog, setError } = dogsSlice.actions;
export default dogsSlice.reducer;
