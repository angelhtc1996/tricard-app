import {getCustomerPayments} from './TRICOR011';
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

test('success get customer payments', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR011);
  // When
  const response = await getCustomerPayments(
    '1',
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response[0]).toHaveProperty('date');
  expect(response[0]).toHaveProperty('branchCode');
  expect(response[0]).toHaveProperty('branchName');
  expect(response[0]).toHaveProperty('invoiceNumber');
  expect(response[0]).toHaveProperty('amount');
  expect(response[0]).toHaveProperty('settlementDate');
});

test('error 500 get customer payments', async () => {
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
    await getCustomerPayments('13', store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get customer payments', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await getCustomerPayments('13', store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
