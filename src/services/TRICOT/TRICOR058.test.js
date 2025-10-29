import {getDocuments} from './TRICOR058';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';

import * as api from 'services/httpClient';
import mockData from 'utils/test/data';
api.request = jest.fn();

OAUTH2.getAccessToken = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();

const initialSetup = async () => {
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  OAUTH2.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  await store.dispatch(setupUserAuth());
};

test('success get documents', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR058);
  // When
  const response = await getDocuments(store.dispatch, store.getState);
  // Then
  expect(response[0]).toHaveProperty('folio');
  expect(response[0]).toHaveProperty('identificationNumber');
});

test('error null get documents', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getDocuments(store.dispatch, store.getState);
  //Then
  expect(response).toStrictEqual([]);
});

test('error 500 get documents', async () => {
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
    await getDocuments(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get documents', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 509,
  });
  // When
  try {
    await getDocuments(store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
