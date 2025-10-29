import {generateSecurityCode} from './TRICOR003';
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
    response: mockData.TRICOR002,
    rut: '162418335',
  });
  await store.dispatch(setupRecoverInfo());
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
};

test('get generate security code', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR003);

  // When
  const params = {
    captchaToken: 'abc123',
  };
  const response = await generateSecurityCode(params, store.getState);

  // Then
  expect(response.description).toBe('SUCCESS');
});

test('get error generate secutiry code', async () => {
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
    const params = {
      captchaToken: 'abc123',
    };
    await generateSecurityCode(params, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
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
      captchaToken: 'abc123',
    };
    await generateSecurityCode(params, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('Error');
  }
});
