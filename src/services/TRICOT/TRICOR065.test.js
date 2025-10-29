import {getWithdrawalState} from './TRICOR065';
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

const processId = '2ae4b57d-5974-42e9-9ad5-48256324ba1a';

test('success get withdrawal state', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR065);
  // When
  const response = await getWithdrawalState(
    processId,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code');
  expect(response).toHaveProperty('description');
  expect(response).toHaveProperty('email');
  expect(response).toHaveProperty('isRetry');
  expect(response).toHaveProperty('bankId');
  expect(response).toHaveProperty('accountTypeId');
  expect(response).toHaveProperty('accountNumber');
  expect(response).toHaveProperty('statusCodeWithdrawal');
});

test('error 500 get withdrawal state', async () => {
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
    await getWithdrawalState(
      processId,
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

test('error unknown get withdrawal state', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await getWithdrawalState(
      processId,
      store.dispatch,
      store.getState,
      error => {
        throw new Error(error);
      },
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
