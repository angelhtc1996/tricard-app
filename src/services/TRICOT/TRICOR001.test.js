import {signInWithCredentials} from './TRICOR001';
import {store} from 'utils/test/setup';
import * as httpClient from 'services/httpClient';
import mockData from 'utils/test/data';

import * as OAUTH2 from './OAUTH2';
import {setupAccessToken} from 'store/modules/auth/auth.actions';

httpClient.request = jest.fn();
OAUTH2.getAccessToken = jest.fn();

test('success response 001', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  httpClient.request.mockResolvedValue(mockData.TRICOR001);
  const params = {
    rut: '162418335',
    password: '1234',
    captchaToken: 'recapMock',
    origin: 'APP',
  };
  // When
  const response = await signInWithCredentials(params, store.getState);

  // Then
  expect(response.token).toBe(mockData.TRICOR001.token);
  expect(response.rut).toBe('162418335');
});

test('get null response', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());

  httpClient.request.mockResolvedValue(null);

  const params = {
    rut: '162418335',
    password: '1234',
    captchaToken: 'recapMock',
    origin: 'APP',
  };

  // When
  try {
    await signInWithCredentials(params, store.getState);
  } catch (error) {
    expect(error.message).toBe('Error al autenticar el usuario.');
  }
});

test('rejected response 001', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());

  httpClient.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'errorTitle',
    errorMesage: 'errorMessage',
  });

  const params = {
    rut: '162418335',
    password: '1234',
    captchaToken: 'recapMock',
    origin: 'APP',
  };

  // When
  try {
    await signInWithCredentials(params, store.getState);
  } catch (error) {
    expect(error.message).toBe('Error - error');
  }
});
