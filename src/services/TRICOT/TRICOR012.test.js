import {getCustomerBalance} from './TRICOR012';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setProduct} from 'store/modules/customer';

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
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
};

test('success get customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR012);
  // When
  const response = await getCustomerBalance(store.dispatch, store.getState);
  // Then
  expect(response).toHaveProperty('maskedCreditCardNumber');
  expect(response).toHaveProperty('balance.identificationNumber');
  expect(response).toHaveProperty('balance.accountStatement');
  expect(response).toHaveProperty('balance.accountStatement.amount');
  expect(response).toHaveProperty('balance.accountStatement.minimalAmount');
  expect(response).toHaveProperty('balance.accountStatement.paymentDayLimit');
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
    await getCustomerBalance(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('get null customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  try {
    await getCustomerBalance(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al abtener las comunas.');
  }
});
