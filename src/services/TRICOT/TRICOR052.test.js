import {createOTP} from './TRICOR052';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';
import * as TRICOR016 from './TRICOR016';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setupCustomer} from 'store/modules/customer/customer.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR016.getCurrentCustomer = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
};

test('success get create otp', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
    instanceId: 1234,
    maskedDestination: 'XXXXX@ionXX.XX',
  });
  // When
  const params = {
    channel: 'EMAIL',
    email: 'esteban.fajardo@ionix.cl',
  };
  const response = await createOTP(params, store.dispatch, store.getState);
  // Then
  expect(response.response).toHaveProperty('code', 0);
  expect(response.response).toHaveProperty('description', 'Success');
  expect(response.response).toHaveProperty('instanceId', 1234);
  expect(response.response).toHaveProperty(
    'maskedDestination',
    'XXXXX@ionXX.XX',
  );
  expect(response).toHaveProperty('channel', 'EMAIL');
});

test('success get create otp', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
    instanceId: 1234,
    maskedDestination: 'XXXXX878',
  });
  // When
  const params = {
    channel: 'SMS',
    phone: '951751878',
  };
  const response = await createOTP(params, store.dispatch, store.getState);
  // Then
  expect(response.response).toHaveProperty('code', 0);
  expect(response.response).toHaveProperty('description', 'Success');
  expect(response.response).toHaveProperty('instanceId', 1234);
  expect(response.response).toHaveProperty('maskedDestination', 'XXXXX878');
  expect(response).toHaveProperty('channel', 'SMS');
});

test('error 500 get create otp', async () => {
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
    const params = {
      channel: 'EMAIL',
      email: 'esteban.fajardo@ionix.cl',
    };
    await createOTP(params, store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 500 get create otp', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    const params = {
      channel: 'EMAIL',
      email: 'esteban.fajardo@ionix.cl',
    };
    await createOTP(params, store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
