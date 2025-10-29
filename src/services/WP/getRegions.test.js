import {getRegions} from './getRegions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';

api.request = jest.fn();

test('get benefits success without page and without id', async () => {
  // Given
  // console.log(mockData.benefits.response);
  api.request.mockResolvedValue(mockData.regions);
  // When
  const response = await getRegions();
  // console.log(response);
  // Then
  expect(response[0]).toHaveProperty('name');
  expect(response[0]).toHaveProperty('parent');
  expect(response[0]).toHaveProperty('regiones');
});

test('get null from benefits response', async () => {
  // Given
  api.request.mockResolvedValue(null);
  // When
  const response = await getRegions();
  // Then
  expect(response).toBe(null);
});

test('get error 500 from benefits response', async () => {
  // Given
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 500,
    errorTitle: 'api.500_error_title',
    errorMesage: 'api.500_error_message',
  });

  try {
    // When
    await getRegions();
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
    expect(error.errorTitle).toBe('api.500_error_title');
  }
});
