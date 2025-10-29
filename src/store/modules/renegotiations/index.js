import {createSlice} from '@reduxjs/toolkit';

import {
  setupBeginning,
  setupSimulation,
  setupPayment,
  setupConfirmation,
} from './renegotiations.actions';

export const initialState = {
  beginning: null,
  simulation: null,
  payment: null,
  confirmation: null,
  error: null,
};

const renegotiationSlice = createSlice({
  name: 'renegotiation',
  initialState,
  reducers: {
    resetRenegotiationsState: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(setupBeginning.fulfilled, (state, action) => {
        state.beginning = action.payload;
      })
      .addCase(setupSimulation.fulfilled, (state, action) => {
        state.simulation = action.payload;
      })
      .addCase(setupPayment.fulfilled, (state, action) => {
        state.payment = action.payload;
      })
      .addCase(setupConfirmation.fulfilled, (state, action) => {
        state.confirmation = action.payload;
      });
  },
});

export const {resetRenegotiationsState} = renegotiationSlice.actions;
export default renegotiationSlice.reducer;
