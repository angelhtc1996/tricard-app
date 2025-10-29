import {getCustomerNonInvoicedMovements} from './TRICOR019';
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

test('success get non invoiced movements', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR019);
  // When
  const response = await getCustomerNonInvoicedMovements(
    {},
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response[0]).toHaveProperty('identificationNumber');
  expect(response[0]).toHaveProperty('description');
  expect(response[0]).toHaveProperty('amount');
  expect(response[0]).toHaveProperty('date');
  expect(response[0]).toHaveProperty('planCode');
  expect(response[0]).toHaveProperty('type');
  expect(response[0]).toHaveProperty('balance');
  expect(response[0]).toHaveProperty('deposits');
  expect(response[0]).toHaveProperty('charges');
});

test('success get empty non invoiced movements', async () => {
  // Given
  await initialSetup();
  const movements = {...mockData.TRICOR019};
  movements.nonInvoicedMovementItems = [];
  api.request.mockResolvedValue(movements);
  // When
  const response = await getCustomerNonInvoicedMovements(
    {},
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toStrictEqual([]);
});

test('error 500 get non invoiced movements', async () => {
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
    await getCustomerNonInvoicedMovements(
      {},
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

test('get null non invoiced movements', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getCustomerNonInvoicedMovements(
    {},
    store.dispatch,
    store.getState,
  );
  expect(response).toStrictEqual([]);
});

test('get unknown error non invoiced movements', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await getCustomerNonInvoicedMovements({}, store.dispatch, store.getState);
  } catch (error) {
    expect(error.message).toStrictEqual('error');
  }
});
