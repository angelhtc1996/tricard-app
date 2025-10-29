import {renegotiationsPayment} from './TRICOR081';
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
  initialAmount: 100000,
  quotas: 6,
  quotaId: 12345,
  paymentAmount: 45000,
  discountAmount: 15000,
  planCode: 1,
  termCode: 1,
  deferralCode: 1,
  email: 'esteban@ionix.cl',
  phoneNumber: '951751878',
  operationType: 'RENEGOCIACION',
  customerName: 'Gonzalo',
  debtAmount: 200000,
  refinancedAmount: 100000,
  rate: 1.3,
  quotaAmount: 25000,
  firstPaymentDate: '2022-07-25',
  eac: 5.3,
  totalCost: 210000,
};

test('success get renegotiations Payment', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const response = await renegotiationsPayment(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('response.code', 0);
  expect(response).toHaveProperty('response.description', 'SUCCESS');
  expect(response).toHaveProperty('initialAmount', 100000);
  expect(response).toHaveProperty('quotas', 6);
  expect(response).toHaveProperty('paymentAmount', 45000);
  expect(response).toHaveProperty('quotaAmount', 25000);
  expect(response).toHaveProperty('firstPaymentDate', '2022-07-25');
  expect(response).toHaveProperty(
    'processId',
    '71217bd7-eddf-4526-8aea-1c6b26f02215',
  );
});

test('error 500 get renegotiations Payment', async () => {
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
    await renegotiationsPayment(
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

test('error unknown get renegotiations Payment', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await renegotiationsPayment(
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
