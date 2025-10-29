import {setCreditCardStatus} from './TRICOR048';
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
  state: true,
  identificationNumber: '66271196',
  entityCode: 1,
  productCode: 2,
};

test('success get credit card status', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const response = await setCreditCardStatus(params, store.dispatch);
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'SUCCESS');
});

test('error 500 get credit card status', async () => {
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
    await setCreditCardStatus(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('get null credit card status', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  try {
    await setCreditCardStatus(params, store.dispatch);
  } catch (error) {
    expect(error.message).toBe(
      'Error al ejecutar la operación sobre el producto digital.',
    );
  }
});

test('error unknown get credit card status', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await setCreditCardStatus(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
