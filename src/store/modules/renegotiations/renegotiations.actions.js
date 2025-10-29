import {createAsyncThunk} from '@reduxjs/toolkit';

import {
  RENEGOTIATION_BEGINNING,
  RENEGOTIATION_SIMULATION,
  RENEGOTIATION_PAYMENT,
  RENEGOTIATION_CONFIRMATION,
} from './renegotiations.types';

import {renegotiationsBeginning} from 'services/TRICOT/TRICOR079';
import {renegotiationsSimulation} from 'services/TRICOT/TRICOR080';
import {renegotiationsPayment} from 'services/TRICOT/TRICOR081';
import {renegotiationsConfirmation} from 'services/TRICOT/TRICOR082';

export const setupBeginning = createAsyncThunk(
  RENEGOTIATION_BEGINNING,
  async (_, {getState, dispatch, rejectWithValue}) => {
    return renegotiationsBeginning(dispatch, getState, rejectWithValue);
  },
);

export const setupSimulation = createAsyncThunk(
  RENEGOTIATION_SIMULATION,
  async (params, {getState, dispatch}) => {
    return renegotiationsSimulation(params, dispatch, getState);
  },
);

export const setupPayment = createAsyncThunk(
  RENEGOTIATION_PAYMENT,
  async (params, {getState, dispatch}) => {
    return renegotiationsPayment(params, dispatch, getState);
  },
);

export const setupConfirmation = createAsyncThunk(
  RENEGOTIATION_CONFIRMATION,
  async (params, {getState, dispatch, rejectWithValue}) => {
    return renegotiationsConfirmation(
      params,
      dispatch,
      getState,
      rejectWithValue,
    );
  },
);
