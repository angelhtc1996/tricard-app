import {getBranches} from './getBranches';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';

api.request = jest.fn();

test('get benefits success without page and without id', async () => {
  // Given
  // console.log(mockData.benefits.response);
  api.request.mockResolvedValue(mockData.branches);
  // When
  const response = await getBranches();
  // console.log(response);
  // Then
  expect(response[0]).toHaveProperty('comuna_name');
  expect(response[0]).toHaveProperty('sucursal_name');
  expect(response[0]).toHaveProperty('direccion');
  expect(response[0]).toHaveProperty('coordenadas');
  expect(response[0]).toHaveProperty('region_name');
});

test('get benefits success with page and id', async () => {
  // Given
  // console.log(mockData.benefits.response);
  api.request.mockResolvedValue(mockData.branches);
  // When
  const response = await getBranches(1);
  // console.log(response);
  // Then
  expect(response[0]).toHaveProperty('comuna_name');
  expect(response[0]).toHaveProperty('sucursal_name');
  expect(response[0]).toHaveProperty('direccion');
  expect(response[0]).toHaveProperty('coordenadas');
  expect(response[0]).toHaveProperty('region_name');
});

test('get null from benefits response', async () => {
  // Given
  api.request.mockResolvedValue(null);
  // When
  const response = await getBranches();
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
    await getBranches();
  } catch (error) {
    // Then
    expect(error.status).toBe(500);
    expect(error.errorTitle).toBe('api.500_error_title');
  }
});
