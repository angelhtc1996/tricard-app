import {renegotiationsConfirmation} from './TRICOR082';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';
import * as TRICOR079 from './TRICOR079';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setupBeginning} from 'store/modules/renegotiations/renegotiations.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR079.renegotiationsBeginning = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupBeginning());
};

const params = {
  token: 'RENEGWEB20200901133700123',
  gateway: {
    name: 'WEBPAY',
    paymentTransactionId: 'RENEGWEB20200901133700123',
  },
};

test('success get customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
    renegotiationCode: 'ABC123',
  });
  // When
  const response = await renegotiationsConfirmation(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('response.code', 0);
  expect(response).toHaveProperty('response.description', 'SUCCESS');
  expect(response).toHaveProperty('response.renegotiationCode', 'ABC123');
  expect(response).toHaveProperty('token', 'RENEGWEB20200901133700123');
  expect(response).toHaveProperty('gateway.name', 'WEBPAY');
  expect(response).toHaveProperty(
    'gateway.paymentTransactionId',
    'RENEGWEB20200901133700123',
  );
});

test('error null get customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await renegotiationsConfirmation(
    params,
    store.dispatch,
    store.getState,
    error => {
      throw new Error(error);
    },
  );

  //Then
  expect(response).toBe(null);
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
    await renegotiationsConfirmation(
      params,
      store.dispatch,
      store.getState,
      error => {
        throw new Error(error);
      },
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});
