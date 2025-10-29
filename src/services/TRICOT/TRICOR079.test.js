import {renegotiationsBeginning} from './TRICOR079';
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

test('success get renegotiations beginning', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR079);
  // When
  const response = await renegotiationsBeginning(
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('processId');
  expect(response).toHaveProperty('paymentPlans');
  expect(response).toHaveProperty('balance');
  expect(response).toHaveProperty('suggestedPaymentPlans');
});

test('error 500 get renegotiations beginning', async () => {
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
    await renegotiationsBeginning(store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});
