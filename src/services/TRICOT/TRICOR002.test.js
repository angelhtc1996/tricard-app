import {getPasswordRecoverInfo} from './TRICOR002';
import * as OAUTH2 from './OAUTH2';
import {store} from 'utils/test/setup';
import {setupAccessToken} from 'store/modules/auth/auth.actions';
import * as api from 'services/httpClient';
import mockData from 'utils/test/data';

api.request = jest.fn();
OAUTH2.getAccessToken = jest.fn();

test('get password recover info', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  api.request.mockResolvedValue(mockData.TRICOR002);

  // When
  const params = {
    rut: '162418335',
    captchaToken: 'abc123',
  };
  const data = await getPasswordRecoverInfo(
    params,
    store.getState,
    store.rejectWithValue,
  );

  // Then
  expect(data.response.token).toBe('2ae4b57d-5974-42e9-9ad5-48256324ba1a');
  expect(data.rut).toBe('162418335');
});

test('error 500 get password recover info', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'api.500_error_title',
    errorMesage: 'api.500_error_message',
  });
  // When
  try {
    const params = {
      rut: '162418335',
      captchaToken: 'abc123',
    };
    await getPasswordRecoverInfo(params, store.getState, store.rejectWithValue);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 404 get password recover info', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 404,
    errorTitle: 'api.404_error_title',
    errorMesage: 'api.404_error_message',
  });
  // When
  try {
    const params = {
      rut: '162418335',
      captchaToken: 'abc123',
    };
    await getPasswordRecoverInfo(params, store.getState, store.rejectWithValue);
  } catch (error) {
    // Then
    expect(error.message).toBe(
      'services_errors.common_title_error:services_errors.customer_not_found',
    );
  }
});

test('error null get password recover info', async () => {
  // Given
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  api.request.mockResolvedValue(null);
  // When
  try {
    const params = {
      rut: '162418335',
      captchaToken: 'abc123',
    };
    await getPasswordRecoverInfo(params, store.getState, store.rejectWithValue);
  } catch (error) {
    // Then
    expect(error.message).toBe(
      'Error al obtener la información de recuperación de contraseña.',
    );
  }
});
