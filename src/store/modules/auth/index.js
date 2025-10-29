import {createSlice} from '@reduxjs/toolkit';

import {
  setupAccessToken,
  setupUserAuth,
  setupRecoverInfo,
  setupSecurityCode,
  setupGeneratePassword,
  setupUpdatePassword,
} from './auth.actions';

export const initialState = {
  accessToken: null,
  credentials: null,
  token: null,
  recoverInfo: null,
  securityCodeData: null,
  rut: null,
  newPasswordData: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    resetAuthState: () => initialState,
    clearAccessToken: state => {
      state.accessToken = null;
    },
    clearToken: state => {
      state.token = null;
    },
    clearCredentials: state => {
      state.credentials = null;
    },
    clearRecoverData: state => {
      state.recoverInfo = null;
      state.token = null;
      state.securityCodeData = null;
      state.newPasswordData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(setupAccessToken.fulfilled, (state, action) => {
        const {access_token, password} = action.payload;
        state.accessToken = access_token;
        if (password) {
          state.credentials = {...state.credentials, password};
        }
      })
      .addCase(setupUserAuth.fulfilled, (state, action) => {
        const {token, rut} = action.payload;
        state.token = token;
        state.credentials = {...state.credentials, rut};
      })
      .addCase(setupRecoverInfo.fulfilled, (state, action) => {
        const {response, rut} = action.payload;
        state.recoverInfo = response;
        state.rut = rut;
      })
      .addCase(setupSecurityCode.fulfilled, (state, action) => {
        state.securityCodeData = action.payload;
      })
      .addCase(setupGeneratePassword.fulfilled, (state, action) => {
        state.newPasswordData = action.payload;
      })
      .addCase(setupUpdatePassword.fulfilled, (state, action) => {
        state.newPasswordData = action.payload;
      });
  },
});

export const {resetAuthState, clearAccessToken, clearToken, clearCredentials} =
  authSlice.actions;

export default authSlice.reducer;
