import {getFolioDocument} from './TRICOR059';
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
const folio = 1234;
test('success get folio document', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR059);
  // When
  const response = await getFolioDocument(
    folio,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toHaveProperty('folio');
  expect(response).toHaveProperty('identificationNumber');
  expect(response).toHaveProperty('content');
});

test('error null get folio document', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await getFolioDocument(
    folio,
    store.dispatch,
    store.getState,
  );
  //Then
  expect(response).toBe(null);
});

test('error 500 get folio document', async () => {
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
    await getFolioDocument(folio, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error 500 get folio document', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 501,
  });
  // When
  try {
    await getFolioDocument(folio, store.dispatch, store.getState);
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
