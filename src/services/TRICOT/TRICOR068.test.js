import {getCustomerProducts} from './TRICOR068';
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

test('success get products', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR068);
  // When
  const response = await getCustomerProducts(store.dispatch, store.getState);
  // Then
  expect(response[0]).toHaveProperty('brandCode', 1);
  expect(response[0]).toHaveProperty('brandDescription', 'TRICOT VISA');
  expect(response[0]).toHaveProperty('productTypeCode', 1);
  expect(response[0]).toHaveProperty('productTypeDescription', 'VISA NACIONAL');
  expect(response[0]).toHaveProperty('entityCode', 1);
  expect(response[0]).toHaveProperty('entityDescription', 'TRICARD');
  expect(response[0]).toHaveProperty('accountNumber', '1084115');
  expect(response[0]).toHaveProperty('role', 'TITULAR');
  expect(response[0]).toHaveProperty('cardHolder', 'MARCELA TRUJILLO');
});

test('success get empty products', async () => {
  // Given
  await initialSetup();
  let data = {...mockData.TRICOR068};
  data.products = null;
  api.request.mockResolvedValue(data);
  // When
  const response = await getCustomerProducts(store.dispatch, store.getState);
  // Then
  expect(response.code).toBe(0);
  expect(response.description).toBe('Success');
});

test('error 500 get products', async () => {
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
    await getCustomerProducts(store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get products', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await getCustomerProducts(store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
