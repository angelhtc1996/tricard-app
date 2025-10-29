import {renegotiationsSimulation} from './TRICOR080';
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
  initialAmount: 130000,
  quotas: 4,
  quotaId: 1234,
  insuranceAccepted: false,
};

test('success get renegotiations Simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR080);
  // When
  const response = await renegotiationsSimulation(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('initialAmount', 130000);
  expect(response).toHaveProperty('quotas', 4);
  expect(response).toHaveProperty('quotaId', 1234);
  expect(response).toHaveProperty('insuranceAccepted', false);
  expect(response).toHaveProperty('response.response.paymentPlans');
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'planName',
    '1 - CONVENIO DE PAGO CASTIGO',
  );
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'quotas',
    1,
  );
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'quotaAmount',
    365051,
  );
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'total',
    365051,
  );
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'deferralName',
    '1 - SIN DIFERIMIENTO  |  1.47',
  );
  expect(response.response.response.paymentPlans[0]).toHaveProperty(
    'dueDate',
    '2021-07-05',
  );
});

test('error null get renegotiations Simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await renegotiationsSimulation(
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

test('error 500 get renegotiations Simulation', async () => {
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
    await renegotiationsSimulation(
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

test('error unknown get renegotiations Simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await renegotiationsSimulation(
      params,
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
