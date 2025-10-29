import {createSlice} from '@reduxjs/toolkit';

import {
  setupCommunes,
  setupMaritalStatuses,
  setupCommercialStatuses,
  setupFundorigins,
  setupOccupations,
  setupProfessions,
  setupActivities,
  setupRegions,
  setupCountries,
  setupOTP,
  setupUpdateContactabilityData,
  setupUpdateCommercialData,
  setupUpdatePersonalData,
} from './profile.actions';

export const initialState = {
  communes: [],
  maritalStatuses: [],
  commercialStatuses: [],
  fundorigins: [],
  occupations: [],
  professions: [],
  activities: [],
  regions: [],
  profile: null,
  countries: [],
  otp: null,
  otpEmail: null,
  otpPhone: null,
  contactabilitydata: null,
  commercialdata: null,
  personaldata: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    resetProfileState: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(setupCommunes.fulfilled, (state, action) => {
        state.communes = action.payload;
      })
      .addCase(setupMaritalStatuses.fulfilled, (state, action) => {
        state.maritalStatuses = action.payload;
      })
      .addCase(setupCommercialStatuses.fulfilled, (state, action) => {
        state.commercialStatuses = action.payload;
      })
      .addCase(setupFundorigins.fulfilled, (state, action) => {
        state.fundorigins = action.payload;
      })
      .addCase(setupOccupations.fulfilled, (state, action) => {
        state.occupations = action.payload;
      })
      .addCase(setupProfessions.fulfilled, (state, action) => {
        state.professions = action.payload;
      })
      .addCase(setupActivities.fulfilled, (state, action) => {
        state.activities = action.payload;
      })
      .addCase(setupRegions.fulfilled, (state, action) => {
        state.regions = action.payload;
      })
      .addCase(setupCountries.fulfilled, (state, action) => {
        state.countries = action.payload;
      })
      .addCase(setupOTP.fulfilled, (state, action) => {
        const {response, channel, param} = action.payload;
        if (channel === 'EMAIL') {
          state.otpEmail = param;
        } else if (channel === 'SMS') {
          state.otpPhone = param;
        }
        state.otp = response;
      })
      .addCase(setupUpdateContactabilityData.fulfilled, (state, action) => {
        state.contactabilitydata = action.payload;
      })
      .addCase(setupUpdateCommercialData.fulfilled, (state, action) => {
        state.commercialdata = action.payload;
      })
      .addCase(setupUpdatePersonalData.fulfilled, (state, action) => {
        state.personaldata = action.payload;
      });
  },
});

export const {resetProfileState} = profileSlice.actions;
export default profileSlice.reducer;
