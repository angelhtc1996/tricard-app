import {withdrawalsSimulation} from './TRICOR062';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';
import * as TRICOR061 from './TRICOR061';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setProduct} from 'store/modules/customer';
import {setupWithdrawalBeginning} from 'store/modules/withdrawal/withdrawal.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR061.withdrawalBeginning = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR061.withdrawalBeginning.mockResolvedValue({
    identificationNumber: '66271196',
    executiveCode: 123,
    branchCode: 711,
    origin: 'WITHDRAWAL',
    ...mockData.TRICOR061,
  });
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupWithdrawalBeginning());
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
};

const params = {
  amount: 120000,
  quota: 4,
  deferral: 1,
};

test('success get withdrawal simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
    paymentPlans: [
      {
        id: '47132119',
        planCode: 22,
        planName: '22 - AVANCE EN CUOTAS WEB',
        quotas: 2,
        quotaAmount: 257360.0,
        total: 514720.0,
        rate: null,
        termCode: 2,
        deferralCode: 1,
        deferralName: '1 - SIN DIFERIMIENTO  |  21.98',
        dueDate: '2022-06-05',
        tnm: 1.6,
        cae: 21.98,
      },
    ],
  });
  // When
  const response = await withdrawalsSimulation(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('paymentPlans');
  expect(response.paymentPlans[0]).toHaveProperty('id', '47132119');
  expect(response.paymentPlans[0]).toHaveProperty(
    'planName',
    '22 - AVANCE EN CUOTAS WEB',
  );
  expect(response.paymentPlans[0]).toHaveProperty('quotas', 2);
  expect(response.paymentPlans[0]).toHaveProperty('quotaAmount', 257360.0);
  expect(response.paymentPlans[0]).toHaveProperty('total', 514720.0);
  expect(response.paymentPlans[0]).toHaveProperty(
    'deferralName',
    '1 - SIN DIFERIMIENTO  |  21.98',
  );
  expect(response.paymentPlans[0]).toHaveProperty(
    'deferralName',
    '1 - SIN DIFERIMIENTO  |  21.98',
  );
  expect(response.paymentPlans[0]).toHaveProperty('dueDate', '2022-06-05');
  expect(response.paymentPlans[0]).toHaveProperty('tnm', 1.6);
  expect(response.paymentPlans[0]).toHaveProperty('cae', 21.98);
  expect(response).toHaveProperty('amount', 120000);
  expect(response).toHaveProperty('quota', 4);
  expect(response).toHaveProperty('deferral', 1);
});

test('error 500 get withdrawal simulation', async () => {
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
    await withdrawalsSimulation(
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

test('get null withdrawal simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await withdrawalsSimulation(
    params,
    store.dispatch,
    store.getState,
  );
  expect(response).toBe(null);
});

test('error unknown get withdrawal simulation', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await withdrawalsSimulation(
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

test('error beginning null withdrawal simulation', async () => {
  // Given
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR061.withdrawalBeginning.mockResolvedValue(null);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupWithdrawalBeginning());
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));

  // When
  try {
    await withdrawalsSimulation(
      params,
      store.dispatch,
      store.getState,
      error => {
        throw new Error(error);
      },
    );
  } catch (error) {
    // Then
    expect(error.message).toBe(
      'Error al simular. Por favor inténtelo nuevamente',
    );
  }
});
