import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PlacesState, Place, PlaceFilter } from '../../types';

const initialState: PlacesState = {
  places: [],
  selectedPlace: null,
  loading: false,
  error: null,
  filter: {
    categories: [],
    radius: 10,
  },
};

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setPlaces: (state, action: PayloadAction<Place[]>) => {
      state.places = action.payload;
      state.error = null;
    },
    addPlace: (state, action: PayloadAction<Place>) => {
      state.places.push(action.payload);
    },
    updatePlace: (state, action: PayloadAction<Place>) => {
      const index = state.places.findIndex(place => place.id === action.payload.id);
      if (index !== -1) {
        state.places[index] = action.payload;
      }
    },
    setSelectedPlace: (state, action: PayloadAction<Place | null>) => {
      state.selectedPlace = action.payload;
    },
    setFilter: (state, action: PayloadAction<Partial<PlaceFilter>>) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setLoading, setPlaces, addPlace, updatePlace, setSelectedPlace, setFilter, setError } =
  placesSlice.actions;
export default placesSlice.reducer;
