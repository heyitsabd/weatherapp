import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Location, Weather } from '../types/weather';
import { reverse, weatherFor } from '../services/api';
import { coordinates } from '../services/location';

type State = {
  location?: Location;
  weather?: Weather;
  favourites: Location[];
  loading: boolean;
  error?: string;
};

const initialState: State = {
  favourites: [],
  loading: false,
};

export const loadLocation = createAsyncThunk(
  'weather/load',
  async (location: Location) => ({
    location,
    weather: await weatherFor(location),
  })
);

export const loadCurrent = createAsyncThunk('weather/current', async () => {
  const coordinate = await coordinates();
  const location = await reverse(coordinate.latitude, coordinate.longitude);
  return { location, weather: await weatherFor(location) };
});

export const loadFavourites = createAsyncThunk('weather/saved', async () =>
  JSON.parse((await AsyncStorage.getItem('weather.favourites')) || '[]') as Location[]
);

const slice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    toggleFavourite(state) {
      if (!state.location) return;
      const i = state.favourites.findIndex(
        (x) =>
          x.latitude === state.location!.latitude &&
          x.longitude === state.location!.longitude
      );
      i >= 0 ? state.favourites.splice(i, 1) : state.favourites.push(state.location);
      void AsyncStorage.setItem(
        'weather.favourites',
        JSON.stringify(state.favourites)
      );
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.favourites = action.payload;
      })
      .addMatcher(
        (action) =>
          action.type === loadLocation.pending.type ||
          action.type === loadCurrent.pending.type,
        (state) => {
          state.loading = true;
          state.error = undefined;
        }
      )
      .addMatcher(
        (action) =>
          action.type === loadLocation.fulfilled.type ||
          action.type === loadCurrent.fulfilled.type,
        (state, action: any) => {
          state.loading = false;
          state.location = action.payload.location;
          state.weather = action.payload.weather;
        }
      )
      .addMatcher(
        (action) =>
          action.type === loadLocation.rejected.type ||
          action.type === loadCurrent.rejected.type,
        (state, action: any) => {
          state.loading = false;
          state.error = action.error.message;
        }
      ),
});

export const { toggleFavourite } = slice.actions;
export const store = configureStore({ reducer: { weather: slice.reducer } });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;