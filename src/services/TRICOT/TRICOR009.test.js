import {getCustomerDocuments} from './TRICOR009';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
};

test('success get customer periods', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR009);
  // When
  const response = await getCustomerDocuments(store.dispatch, store.getState);
  // Then
  expect(response.length).toBe(2);
  expect(response[0]).toHaveProperty('type');
  expect(response[0]).toHaveProperty('signatureDate');
  expect(response[0]).toHaveProperty('format');
  expect(response[0]).toHaveProperty('electronicCode');
  expect(response[0]).toHaveProperty('origin');
  expect(response[0]).toHaveProperty('description');
  expect(response[0]).toHaveProperty('date');
  expect(response[0]).toHaveProperty('url');
});

test('get null customer periods', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getCustomerDocuments(store.dispatch, store.getState);
  // Then
  expect(response.length).toBe(0);
});

test('error 500 get customer periods', async () => {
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
    await getCustomerDocuments(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get customer periods', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await getCustomerDocuments(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
