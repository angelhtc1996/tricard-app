import {setNegativeRecords} from './TRICOR039';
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

test('success get customer balance', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
  });
  // When
  const params1 = {
    productCode: 2,
    entityCode: 1,
    state: false,
    type: 4,
  };
  const response1 = await setNegativeRecords(params1, store.dispatch);
  // Then
  expect(response1.code).toBe(0);
  expect(response1.description).toBe('Success');

  const params2 = {
    productCode: 2,
    entityCode: 1,
    state: true,
    type: 4,
  };
  const response2 = await setNegativeRecords(params2, store.dispatch);
  // Then
  expect(response2.code).toBe(0);
  expect(response2.description).toBe('Success');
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
    await setNegativeRecords(store.dispatch, store.getState);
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
    await setNegativeRecords(store.dispatch, store.getState);
  } catch (error) {
    expect(error.message).toStrictEqual(
      'Error al crear un registro negativo del producto digital.',
    );
  }
});
