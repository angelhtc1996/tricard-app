import {getBenefits} from './getBenefits';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';

api.request = jest.fn();

test('get benefits success without page and without id', async () => {
  // Given
  // console.log(mockData.benefits.response);
  api.request.mockResolvedValue(mockData.benefits.response);
  // When
  const response = await getBenefits();
  // console.log(response);
  // Then
  expect(response).toHaveProperty('categories');
  expect(response.categories.length).toBe(4);
  expect(response.categories).toStrictEqual([
    'Todas',
    'Delivery',
    'Belleza',
    'Salud',
  ]);
  expect(response).toHaveProperty('response');
});

test('get benefits success with page and id', async () => {
  // Given
  // console.log(mockData.benefits.response);
  api.request.mockResolvedValue(mockData.benefits.response);
  // When
  const response = await getBenefits(1, 123);
  // console.log(response);
  // Then
  expect(response).toHaveProperty('categories');
  expect(response.categories.length).toBe(4);
  expect(response.categories).toStrictEqual([
    'Todas',
    'Delivery',
    'Belleza',
    'Salud',
  ]);
  expect(response).toHaveProperty('response');
});

test('get null from benefits response', async () => {
  // Given
  api.request.mockResolvedValue(null);
  // When
  const response = await getBenefits();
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
    await getBenefits();
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
    expect(error.errorTitle).toBe('api.500_error_title');
  }
});
