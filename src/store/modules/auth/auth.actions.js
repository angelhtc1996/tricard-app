import {createAsyncThunk} from '@reduxjs/toolkit';

import {
  ACCESS_TOKEN,
  USER_AUTHENTICATION,
  USER_PASSWORD_RECOVER_INFO,
  USER_GENERATE_SECURITY_CODE,
  USER_GENERATE_NEW_PASSWORD,
  USER_CHANGE_PASSWORD,
} from './auth.types';

import {getAccessToken} from 'services/TRICOT/OAUTH2';
import {signInWithCredentials} from 'services/TRICOT/TRICOR001';
import {getPasswordRecoverInfo} from 'services/TRICOT/TRICOR002';
import {generateSecurityCode} from 'services/TRICOT/TRICOR003';
import {generateCustomerPassword} from 'services/TRICOT/TRICOR004';
import {customerUpdatePassword} from 'services/TRICOT/TRICOR005';

export const setupAccessToken = createAsyncThunk(ACCESS_TOKEN, async params => {
  return getAccessToken(params);
});

export const setupUserAuth = createAsyncThunk(
  USER_AUTHENTICATION,
  async (params, {getState}) => {
    return signInWithCredentials(params, getState);
  },
);

export const setupRecoverInfo = createAsyncThunk(
  USER_PASSWORD_RECOVER_INFO,
  async (params, {getState}) => {
    return getPasswordRecoverInfo(params, getState);
  },
);

export const setupSecurityCode = createAsyncThunk(
  USER_GENERATE_SECURITY_CODE,
  async (params, {getState}) => {
    return generateSecurityCode(params, getState);
  },
);

export const setupGeneratePassword = createAsyncThunk(
  USER_GENERATE_NEW_PASSWORD,
  async (params, {getState}) => {
    return generateCustomerPassword(params, getState);
  },
);

export const setupUpdatePassword = createAsyncThunk(
  USER_CHANGE_PASSWORD,
  async (params, {getState, dispatch}) => {
    return customerUpdatePassword(params, dispatch, getState);
  },
);
