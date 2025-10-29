import {updateContactabilityData} from './TRICOR053';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';
import * as TRICOR052 from './TRICOR052';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setupOTP} from 'store/modules/profile/profile.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR052.createOTP = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  TRICOR052.createOTP.mockResolvedValue({
    response: {
      code: 0,
      description: 'Success',
      instanceId: 1234,
      maskedDestination: 'XXXXX878',
    },
    channel: 'SMS',
    param: '',
  });
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupOTP());
};

test('success updateContactabilityData', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue({
    code: 0,
    description: 'Success',
  });
  // When
  const response = await updateContactabilityData(
    'CODE',
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'Success');
});

test('error null updateContactabilityData', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  try {
    await updateContactabilityData('CODE', store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al actualizar los datos de contacto.');
  }
});

test('error 500 updateContactabilityData', async () => {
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
    await updateContactabilityData(
      'CODE',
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
