import {getCustomerInvoicedMovements} from './TRICOR018';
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

test('success get movements', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR018);
  // When
  const response = await getCustomerInvoicedMovements(
    '2022-01',
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response[0]).toHaveProperty('origin');
  expect(response[0]).toHaveProperty('date');
  expect(response[0]).toHaveProperty('description');
  expect(response[0]).toHaveProperty('operationAmount');
  expect(response[0]).toHaveProperty('totalAmount');
  expect(response[0]).toHaveProperty('quotaNumber');
  expect(response[0]).toHaveProperty('quotaAmount');
  expect(response[0]).toHaveProperty('lineType');
  expect(response[0]).toHaveProperty('type');
  expect(response[0]).toHaveProperty('balance');
});

test('success get empty invoiced movements', async () => {
  // Given
  await initialSetup();
  let movements = {...mockData.TRICOR018};
  movements.movementDetailItems = [];
  api.request.mockResolvedValue(movements);
  // When
  const response = await getCustomerInvoicedMovements(
    '2022-01',
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toStrictEqual([]);
});

test('error 500 get invoiced movements', async () => {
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
    await getCustomerInvoicedMovements(
      '2022-01',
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

test('get null invoiced movements', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getCustomerInvoicedMovements(
    '2022-01',
    store.dispatch,
    store.getState,
  );
  expect(response).toStrictEqual([]);
});

test('get unknown invoiced movements', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await getCustomerInvoicedMovements(
      '2022-01',
      store.dispatch,
      store.getState,
    );
  } catch (error) {
    expect(error.message).toStrictEqual('error');
  }
});
