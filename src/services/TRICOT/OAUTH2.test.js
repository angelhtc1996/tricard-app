import {getAccessToken} from './OAUTH2';
import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
import * as enc from 'utils/utils/encrypt';
import {waitFor} from '@testing-library/react-native';

api.request = jest.fn();
enc.encrypt = jest.fn();

test('get access token withuot password', async () => {
  // Given
  api.request.mockResolvedValue(mockData.OAUTH2);

  // When
  const response = await getAccessToken();

  // Then
  expect(response.access_token).toBe('pD9WOiMsxsBqrMbEhFWX6zzx6UhepWOf');
  expect(response.password).toBe(undefined);
});

test('get access token with password', async () => {
  // Given
  enc.encrypt.mockResolvedValue('passwordEncrypted');
  api.request.mockResolvedValue(mockData.OAUTH2);

  // When
  const params = {password: '#shfs$%'};
  const response = await getAccessToken(params);

  // Then
  expect(response.access_token).toBe('pD9WOiMsxsBqrMbEhFWX6zzx6UhepWOf');
  expect(response.password).toBe('passwordEncrypted');
});

test('get null response', async () => {
  // Given
  api.request.mockResolvedValue(null);

  // When
  try {
    const pass = '#shfs$%';
    await getAccessToken(pass);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al obtener autorización de acceso');
  }
});

test('get error', async () => {
  // Given
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'errorTitle',
    errorMesage: 'errorMessage',
  });

  try {
    // When
    await getAccessToken();
  } catch (error) {
    // Then
    expect(error.message).toBe('errorTitle:errorMessage');
  }
});
