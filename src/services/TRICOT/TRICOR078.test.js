import {getCreditCardData} from './TRICOR078';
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

const params = {
  access_token: 'VEGfDu20a2kU4JnLbFjmfU9FWJ4rxFY5',
  token: 'e4c867b3-8eac-4aa9-573y-f42dc47798c2',
  rut: '66171196',
  entityCode: 1,
  productCode: 1,
};

test('success get credit card data', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR078);
  // When
  const response = await getCreditCardData(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code');
  expect(response).toHaveProperty('description');
  expect(response).toHaveProperty('entityCode');
  expect(response).toHaveProperty('productCode');
  expect(response).toHaveProperty('creditCard.cardHolder');
  expect(response).toHaveProperty('creditCard.statusTypeCode');
  expect(response).toHaveProperty('creditCard.encryptedData');
});

test('error 500 get credit card data', async () => {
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
    await getCreditCardData(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get credit card data', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await getCreditCardData(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
