import {signOut} from './TRICOR067';
import {store} from 'utils/test/setup';
import * as api from 'services/httpClient';
api.request = jest.fn();

const params = {
  rut: '66271196',
  token: '2ae4b57d-5974-42e9-9ad5-48256324ba1a',
  access_token: 'VEGfDu20a2kU4JnLbFjmfU9FWJ4rxFY5',
};

test('success get sign out', async () => {
  // Given
  api.request.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const response = await signOut(params, store.dispatch);
  // Then
  expect(response).toHaveProperty('code', 0);
  expect(response).toHaveProperty('description', 'SUCCESS');
});

test('error 500 get sign out', async () => {
  // Given
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'api.500_error_title',
    errorMesage: 'api.500_error_message',
  });
  // When
  try {
    await signOut(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get sign out', async () => {
  // Given
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await signOut(params, store.dispatch);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
