import {createSlice} from '@reduxjs/toolkit';

import {
  setupAccountTypes,
  setupBanks,
  setupPaymentMethods,
  setupBankingInformation,
  setupInsurances,
  setupSuperFeseability,
  setupWithdrawalBeginning,
  setupWithdrawalsSimulation,
  setupWithdrawalsConfirmation,
  setupWithdrawalState,
  getRetryWithdrawal,
} from './withdrawal.actions';

export const initialState = {
  beginning: null,
  simulation: [],
  confirmation: null,
  withdrawals: null,
  bankingInformation: null,
  accountTypes: [],
  banks: [],
  paymentMethods: [],
  data: null,
  insurances: [],
  lifeInsurance: false,
  creditLifeInsurance: false,
  unemploymentInsurance: false,
  superMode: false,
  isSuperModeAvailable: false,
};

const withdrawalSlice = createSlice({
  name: 'withdrawal',
  initialState,
  reducers: {
    resetWithdrawalState: () => initialState,
    setLifeInsuranceValue: (state, action) => {
      state.lifeInsurance = action.payload;
    },
    setCreditLifeInsuranceValue: (state, action) => {
      state.creditLifeInsurance = action.payload;
    },
    setUnemploymentInsuranceValue: (state, action) => {
      state.unemploymentInsurance = action.payload;
    },
    resetInsuranceValues: state => {
      state.lifeInsurance = false;
      state.creditLifeInsurance = false;
      state.unemploymentInsurance = false;
    },
    setwithdrawalData: (state, action) => {
      state.data = {...state.data, ...action.payload};
    },
    clearwithdrawalData: state => {
      state.data = null;
    },
    setSuperMode: (state, action) => {
      state.superMode = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(setupAccountTypes.fulfilled, (state, action) => {
        state.accountTypes = action.payload;
      })
      .addCase(setupBanks.fulfilled, (state, action) => {
        state.banks = action.payload;
      })
      .addCase(setupPaymentMethods.fulfilled, (state, action) => {
        state.paymentMethods = action.payload;
      })
      .addCase(setupBankingInformation.fulfilled, (state, action) => {
        state.bankingInformation = action.payload;
      })
      .addCase(setupInsurances.fulfilled, (state, action) => {
        state.insurances = action.payload;
      })
      .addCase(setupSuperFeseability.fulfilled, (state, action) => {
        state.isSuperModeAvailable = action.payload;
      })
      .addCase(setupWithdrawalBeginning.fulfilled, (state, action) => {
        state.beginning = action.payload;
      })
      .addCase(setupWithdrawalsSimulation.fulfilled, (state, action) => {
        state.simulation = action.payload;
      })
      .addCase(setupWithdrawalsConfirmation.fulfilled, (state, action) => {
        state.confirmation = action.payload;
      })
      .addCase(setupWithdrawalState.fulfilled, (state, action) => {
        state.confirmation = action.payload;
      })
      .addCase(getRetryWithdrawal.fulfilled, (state, action) => {
        state.confirmation = action.payload;
      });
  },
});

export const {
  resetWithdrawalState,
  setLifeInsuranceValue,
  setCreditLifeInsuranceValue,
  setUnemploymentInsuranceValue,
  resetInsuranceValues,
  setwithdrawalData,
  clearwithdrawalData,
  setSuperMode,
} = withdrawalSlice.actions;

export default withdrawalSlice.reducer;
