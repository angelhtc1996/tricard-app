import {withdrawalRetry} from './TRICOR066';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';
import * as TRICOR016 from './TRICOR016';
import * as TRICOR024 from './TRICOR024';
import * as TRICOR061 from './TRICOR061';
import * as TRICOR062 from './TRICOR062';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setwithdrawalData} from 'store/modules/withdrawal';
import {
  setupWithdrawalBeginning,
  setupPaymentMethods,
} from 'store/modules/withdrawal/withdrawal.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR016.getCurrentCustomer = jest.fn();
TRICOR024.getPaymentMethods = jest.fn();
TRICOR061.withdrawalBeginning = jest.fn();
TRICOR062.withdrawalsSimulation = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  TRICOR024.getPaymentMethods.mockResolvedValue([
    {id: 1, name: 'Abono en cuenta'},
  ]);
  TRICOR061.withdrawalBeginning.mockResolvedValue({
    identificationNumber: '66271196',
    executiveCode: 123,
    branchCode: 711,
    origin: 'WITHDRAWAL',
    ...mockData.TRICOR061,
  });
  TRICOR062.withdrawalsSimulation.mockResolvedValue(mockData.TRICOR062);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupPaymentMethods());
  await store.dispatch(setupWithdrawalBeginning());
  await store.dispatch(
    setwithdrawalData({
      bankInformation: {
        bankId: '13',
        bank: 'BANCO ESTADO',
        accountTypeId: '3',
        accountType: 'CTA CORRIENTE',
        accountNumber: '1234455789',
        email: 'esteban@ionix.cl',
      },
      plan: mockData.TRICOR062.paymentPlans[0],
    }),
  );
};

const params = {
  processId: '2ae4b57d-5974-42e9-9ad5-48256324ba1a',
  bankId: 13,
  accountType: 2,
  accountNumber: '12365868686',
};

test('success withdrawal retry', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR066);
  // When
  const response = await withdrawalRetry(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'Success');
  expect(response).toHaveProperty('parentInstanceId', 123456789);
  expect(response).toHaveProperty('statusDepTransaction', 'ESTADO_TRX');
  expect(response).toHaveProperty('isRetry', false);
});

test('error 500 withdrawal retry', async () => {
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
    await withdrawalRetry(params, store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown withdrawal retry', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await withdrawalRetry(params, store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
