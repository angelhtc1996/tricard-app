import {createSlice} from '@reduxjs/toolkit';

export const initialState = {
  isLoading: true,
  firstLaunch: true,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    resetAppState: () => initialState,
    setAppFirstLaunch: state => {
      state.firstLaunch = true;
    },
    clearAppFirstLaunch: state => {
      state.firstLaunch = false;
    },
    setAppIsLoading: state => {
      state.isLoading = true;
    },
    clearAppIsLoading: state => {
      state.isLoading = false;
    },
  },
});

export const {
  resetAppState,
  setAppFirstLaunch,
  clearAppFirstLaunch,
  setAppIsLoading,
  clearAppIsLoading,
} = appSlice.actions;
export default appSlice.reducer;
