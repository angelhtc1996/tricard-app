import {updatePersonalData} from './TRICOR055';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();

const params = {
  maritalStatusCode: 1,
  countryCode: 1,
  addresss: {
    regionCode: 13,
    communeCode: 141,
    street: 'Los Olmos',
    number: '3033',
    apartment: '1507',
    reference: 'sin referencia',
  },
};

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
};

test('success update personal data', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
  });
  // When
  const response = await updatePersonalData(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'Success');
});

test('error null update personal data', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  try {
    await updatePersonalData(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al actualizar los datos personales.');
  }
});

test('error 500 update personal data', async () => {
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
    await updatePersonalData(params, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});
