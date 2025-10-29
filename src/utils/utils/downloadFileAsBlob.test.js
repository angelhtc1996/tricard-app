import {downloadFileAsBlob} from './downloadFileAsBlob';
import * as http from 'services/httpClient';

http.requestblob = jest.fn();

Object.defineProperty(global, 'FileReader', {
  writable: true,
  value: jest.fn().mockImplementation(() => ({
    readAsDataURL: jest.fn(),
    onload: jest.fn(),
    onerror: jest.fn(),
  })),
});

test('get file', async () => {
  // Given
  const url = 'https://www.iconexchile.cl/file.pdf';
  http.requestblob.mockResolvedValue({data: 'datablob'});
  // When
  downloadFileAsBlob(url);

  // Then
});

test('request throw Error', async () => {
  // Given
  const url = 'http://file.pdf';
  http.requestblob.mockRejectedValue('Error');
  // When
  try {
    downloadFileAsBlob(url);
  } catch (error) {
    // Then
    expect(error.message).toBe('Error');
  }
});
