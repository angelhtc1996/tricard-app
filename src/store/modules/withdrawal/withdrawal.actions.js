import {createAsyncThunk} from '@reduxjs/toolkit';

import {
  ACCOUNTTYPES,
  BANKS,
  PAYMENT_METHODS,
  BEGINNING,
  SIMULATION,
  CONFIRMATION,
  BANKINGINFORMATION,
  INSURANCES,
  UPDATE_INSURANCES,
  FEASIBILITY,
  SUPER_FEASIBILITY,
  GET_WITHDRAWAL_STATE,
  RETRY_WITHDRAWAL,
} from './withdrawal.types';

import {getAccountTypes} from 'services/TRICOT/TRICOR022';
import {getBanks} from 'services/TRICOT/TRICOR023';
import {getPaymentMethods} from 'services/TRICOT/TRICOR024';
import {getBankingInformation} from 'services/TRICOT/TRICOR051';
import {getInsurances} from 'services/TRICOT/TRICOR056';
import {updateInsurances} from 'services/TRICOT/TRICOR057';
import {withdrawalBeginning} from 'services/TRICOT/TRICOR061';
import {withdrawalsSimulation} from 'services/TRICOT/TRICOR062';
import {getFeasibility} from 'services/TRICOT/TRICOR064';

// Avance
import {withdrawalsConfirmation} from 'services/TRICOT/TRICOR063';
// Super Avance
import {getWithdrawalState} from 'services/TRICOT/TRICOR065';

import {withdrawalRetry} from 'services/TRICOT/TRICOR066';

export const setupAccountTypes = createAsyncThunk(
  ACCOUNTTYPES,
  async (_, {getState, dispatch}) => {
    return getAccountTypes(dispatch, getState);
  },
);

export const setupBanks = createAsyncThunk(
  BANKS,
  async (_, {getState, dispatch}) => {
    return getBanks(dispatch, getState);
  },
);

export const setupPaymentMethods = createAsyncThunk(
  PAYMENT_METHODS,
  async (_, {getState, dispatch}) => {
    return getPaymentMethods(dispatch, getState);
  },
);

export const setupBankingInformation = createAsyncThunk(
  BANKINGINFORMATION,
  async (_, {getState, dispatch}) => {
    return getBankingInformation(dispatch, getState);
  },
);

export const setupInsurances = createAsyncThunk(
  INSURANCES,
  async (_, {getState, dispatch}) => {
    return getInsurances(dispatch, getState);
  },
);

export const setupUpdateInsurances = createAsyncThunk(
  UPDATE_INSURANCES,
  async (params, {getState, dispatch}) => {
    return updateInsurances(params, dispatch, getState);
  },
);

export const setupWithdrawalBeginning = createAsyncThunk(
  BEGINNING,
  async (_, {getState, dispatch, rejectWithValue}) => {
    return withdrawalBeginning(dispatch, getState, rejectWithValue);
  },
);

export const setupWithdrawalsSimulation = createAsyncThunk(
  SIMULATION,
  async (params, {getState, dispatch}) => {
    return withdrawalsSimulation(params, dispatch, getState);
  },
);

export const setupWithdrawalsConfirmation = createAsyncThunk(
  CONFIRMATION,
  async (_, {getState, dispatch}) => {
    return withdrawalsConfirmation(dispatch, getState);
  },
);

export const setupFeseability = createAsyncThunk(
  FEASIBILITY,
  async (_, {getState, dispatch}) => {
    return getFeasibility({origin: 'WITHDRAWAL'}, dispatch, getState);
  },
);

export const setupSuperFeseability = createAsyncThunk(
  SUPER_FEASIBILITY,
  async (_, {getState, dispatch}) => {
    return getFeasibility({origin: 'SUPERWITHDRAWAL'}, dispatch, getState);
  },
);

export const setupWithdrawalState = createAsyncThunk(
  GET_WITHDRAWAL_STATE,
  async (process_id, {getState, dispatch, rejectWithValue}) => {
    return getWithdrawalState(process_id, dispatch, getState, rejectWithValue);
  },
);

export const getRetryWithdrawal = createAsyncThunk(
  RETRY_WITHDRAWAL,
  async (params, {getState, dispatch, rejectWithValue}) => {
    return withdrawalRetry(params, dispatch, getState, rejectWithValue);
  },
);
