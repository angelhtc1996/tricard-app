import {requestWithdrawalOTP} from './TRICOR083';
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

test('success update password', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
    maskedDestinaton: 'XXXXX4321',
  });
  // When
  const params = {
    processId: '1234-5678-1234',
    identificationNumber: '66271196',
  };
  const response = await requestWithdrawalOTP(params, store.dispatch);
  // Then
  expect(response.code).toBe(0);
  expect(response.description).toBe('SUCCESS');
});

test('error 500 update password', async () => {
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
  const params = {
    processId: '1234-5678-1234',
    identificationNumber: '66271196',
  };
  try {
    await requestWithdrawalOTP(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 409 update password', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 409,
    errorTitle: 'api.common_error_title',
    errorMesage: 'error',
  });
  // When
  const params = {
    processId: '1234-5678-1234',
    identificationNumber: '66271196',
  };
  try {
    await requestWithdrawalOTP(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.common_error_title:error');
  }
});
