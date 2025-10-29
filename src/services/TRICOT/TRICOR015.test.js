import {getCustomerAddress} from './TRICOR015';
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

test('success get customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR015);
  // When
  const response = await getCustomerAddress(store.dispatch, store.getState);
  // Then
  expect(response.addressItems[0]).toHaveProperty('regionCode');
  expect(response.addressItems[0]).toHaveProperty('regionName');
  expect(response.addressItems[0]).toHaveProperty('communeCode');
  expect(response.addressItems[0]).toHaveProperty('communeName');
  expect(response.addressItems[0]).toHaveProperty('street');
  expect(response.addressItems[0]).toHaveProperty('number');
  expect(response.addressItems[0]).toHaveProperty('apartment');
  expect(response.addressItems[0]).toHaveProperty('town');
  expect(response.addressItems[0]).toHaveProperty('reference');
  expect(response.addressItems[0]).toHaveProperty('type');
  expect(response.addressItems[0]).toHaveProperty('valid');
  expect(response.addressItems[0]).toHaveProperty('provinceCode');
});

test('error 500 get customer balance', async () => {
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
    await getCustomerAddress(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('get null customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  try {
    await getCustomerAddress(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al obtener las direcciones.');
  }
});
