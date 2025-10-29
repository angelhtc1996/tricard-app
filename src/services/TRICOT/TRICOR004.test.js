import {generateCustomerPassword} from './TRICOR004';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR002 from './TRICOR002';

import {store} from 'utils/test/setup';
import {
  setupAccessToken,
  setupRecoverInfo,
} from 'store/modules/auth/auth.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR002.getPasswordRecoverInfo = jest.fn();

const initialSetup = async () => {
  TRICOR002.getPasswordRecoverInfo.mockResolvedValue({
    rut: '162418335',
    response: mockData.TRICOR002,
  });
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupRecoverInfo());
};

test('success generate customer password', async () => {
  // Given
  await initialSetup();

  api.request.mockResolvedValue({code: 0, description: 'SUCCESS'});

  // When
  const params = {
    code: 'ABC123',
    password: '9999',
  };
  const response = await generateCustomerPassword(params, store.getState);
  // Then
  expect(response.code).toBe(0);
  expect(response.description).toBe('SUCCESS');
});

test('error generate customer password', async () => {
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
  const params = {
    code: 'ABC123',
    password: '9999',
  };

  try {
    await generateCustomerPassword(
      params,
      store.getState,
      error => new Error(error),
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 409 generate customer password', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 409,
    errorTitle: 'api.500_error_title',
    errorMesage: 'api.500_error_message',
  });

  // When
  const params = {
    code: 'ABC123',
    password: '9999',
  };

  try {
    await generateCustomerPassword(
      params,
      store.getState,
      error => new Error(error),
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});

test('get null response', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);

  // When
  try {
    const params = {
      code: 'ABC123',
      password: '9999',
    };
    await generateCustomerPassword(params, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('Error al generar la nueva contraseña.');
  }
});

test('get unknown error', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    message: 'Error',
    status: 666,
  });

  // When
  try {
    const params = {
      code: 'ABC123',
      password: '9999',
    };
    await generateCustomerPassword(params, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('Error');
  }
});
