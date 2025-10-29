import {request, requestblob, requestHtml} from './httpClient';
import axios from 'axios';

jest.mock('axios');

test('response tasks', async () => {
  // Given
  const tasks = {
    data: [
      {id: 1, title: 'Desarrollo Front'},
      {id: 2, title: 'Desarrollo Back'},
    ],
  };
  axios.mockResolvedValue(tasks);
  // When
  const response = await request('GET', 'url', {}, 'token', 'access_token');
  const withData = {
    headers: {
      Accept: 'application/json',
      Authorization: 'Bearer access_token',
      'Content-Type': 'application/json',
      'customer-key': 'token',
    },
    method: 'GET',
    timeout: 38000,
    url: 'url',
  };
  // Then
  expect(axios).toHaveBeenCalledWith(withData);
  expect(response).toEqual(tasks.data);
});

test('error 500', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 500,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await request('GET', 'url', {}, 'token', 'access_token');
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
    expect(error.errorTitle).toBe('api.500_error_title');
    expect(error.errorMesage).toBe('api.500_error_message');
  }
});

test('error 400', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 400,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await request('GET', 'url', {}, 'token', 'access_token');
  } catch (error) {
    // Then
    expect(error.status).toBe(400);
    expect(error.errorTitle).toBe('api.400_error_title');
    expect(error.errorMesage).toBe('api.400_error_message');
  }
});

test('error 401', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 401,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await request('GET', 'url', {}, 'token', 'access_token');
  } catch (error) {
    // Then
    expect(error.status).toBe(401);
    expect(error.errorTitle).toBe('api.401_error_title');
    expect(error.errorMesage).toBe('api.401_error_message');
  }
});

test('error 403', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 403,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await request('GET', 'url', {}, 'token', 'access_token');
  } catch (error) {
    // Then
    expect(error.status).toBe(403);
    expect(error.errorTitle).toBe('api.403_error_title');
    expect(error.errorMesage).toBe('api.403_error_message');
  }
});

test('error 404', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 404,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await request('GET', 'url', {}, 'token', 'access_token');
  } catch (error) {
    // Then
    expect(error.status).toBe(404);
    expect(error.errorTitle).toBe('api.404_error_title');
    expect(error.errorMesage).toBe('api.404_error_message');
  }
});

test('response success - requestHtml', async () => {
  // Given
  axios.mockResolvedValue('<html></html>');
  // When
  await requestHtml('GET', 'url', 'params');
  // Then
  expect(axios).toHaveBeenCalledWith({
    method: 'GET',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    url: 'url',
    timeout: 38000,
  });
});

test('response error - requestHtml', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 500,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await requestHtml('GET', 'url', 'params');
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
  }
});

test('response success - requestblob', async () => {
  // Given
  axios.mockResolvedValue('<html></html>');
  // When
  await requestblob('GET', 'url', 'data');
  // Then
  expect(axios).toHaveBeenCalledWith({
    method: 'GET',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    responseType: 'blob',
    url: 'url',
    timeout: 38000,
  });
});

test('response error - requestblob', async () => {
  // Given
  axios.mockRejectedValue({
    response: {
      error: 'Error',
      message: 'error',
      status: 500,
      errorTitle: 'errorTitle',
      errorMesage: 'errorMessage',
    },
  });
  // When
  try {
    await requestblob('GET', 'url', 'params');
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
  }
});
