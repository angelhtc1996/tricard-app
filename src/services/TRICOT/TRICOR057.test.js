import {updateInsurances} from './TRICOR057';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();

const params = {
  life: true,
  credit: false,
  unemployment: false,
};

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
};

test('success update insurances', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
  });
  // When
  const response = await updateInsurances(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'Success');
});

test('error null update insurances', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await updateInsurances(
    params,
    store.dispatch,
    store.getState,
  );
  //Then
  expect(response).toBe(null);
});

test('error 500 update insurances', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'api.500_error_title',
    errorMesage: 'api.500_error_message',
  });
  // When
  try {
    await updateInsurances(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 500 update insurances', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await updateInsurances(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
