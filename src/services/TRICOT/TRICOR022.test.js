import {getAccountTypes} from './TRICOR022';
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

test('success get account types', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
    accountTypes: [
      {
        id: 3,
        name: 'Cuenta Ahorro',
        active: true,
        itauCode: '10',
      },
      {
        id: 2,
        name: 'Cuenta Corriente',
        active: false,
        itauCode: '20',
      },
      {
        id: 1,
        name: 'Cuenta Vista / Cuenta Rut',
        active: true,
        itauCode: '40',
      },
    ],
  });
  // When
  const response = await getAccountTypes(store.dispatch, store.getState);
  // Then
  expect(response.length).toBe(2);
  expect(response[0]).toHaveProperty('value');
  expect(response[0]).toHaveProperty('label');
});

test('error 500 get account types', async () => {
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
    await getAccountTypes(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('get null account types', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getAccountTypes(store.dispatch, store.getState);
  expect(response).toStrictEqual([]);
});

test('get unknown error account types', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    await getAccountTypes(store.dispatch, store.getState);
  } catch (error) {
    expect(error.message).toStrictEqual('error');
  }
});
