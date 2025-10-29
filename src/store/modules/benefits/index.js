import {createSlice} from '@reduxjs/toolkit';

import {setupBenefits} from './benefits.actions';

export const initialState = {
  benefits: [],
  benefitsCategories: [],
  benefit: null,
};

const benefitSlice = createSlice({
  name: 'benefit',
  initialState,
  reducers: {
    resetBenefitState: () => initialState,
    setBenefit: (state, action) => {
      state.benefit = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(setupBenefits.fulfilled, (state, action) => {
      if (action.payload != null) {
        const {categories, response} = action.payload;
        state.benefits = response;
        state.benefitsCategories = categories;
      }
    });
  },
});

export const {resetBenefitState, setBenefit} = benefitSlice.actions;
export default benefitSlice.reducer;
