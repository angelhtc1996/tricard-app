import {createSlice} from '@reduxjs/toolkit';

export const initialState = {
  isConnected: null,
  type: null,
};

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    resetNetworkState: () => initialState,
    setNetworkStatus: (state, action) => {
      const {isConnected, type} = action.payload;
      state.isConnected = isConnected;
      state.type = type;
    },
  },
});

export const {resetNetworkState, setNetworkStatus} = networkSlice.actions;
export default networkSlice.reducer;
