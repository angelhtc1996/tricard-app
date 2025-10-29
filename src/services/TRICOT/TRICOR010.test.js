import {getCustomerDocumentDetail} from './TRICOR010';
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

test('success get customer document detail', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR010);
  // When
  const params = {
    folio: 'FOLIO123',
    date: '2022-07-30',
  };
  const response = await getCustomerDocumentDetail(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).not.toBe(null);
});

test('get null customer document detail', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const params = {
    folio: 'FOLIO123',
    date: '2022-07-30',
  };
  const response = await getCustomerDocumentDetail(
    params,
    store.dispatch,
    store.getState,
  );
  // Then
  expect(response).toBe(null);
});

test('error 500 get customer document detail', async () => {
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
      folio: 'FOLIO123',
      date: '2022-07-30',
    };
    await getCustomerDocumentDetail(
      params,
      store.dispatch,
      store.getState,
      error => {
        throw new Error(error);
      },
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('error unknown get customer document detail', async () => {
  // Given
  await initialSetup();
  api.request.mockRejectedValue({
    error: 'Error',
    message: 'error',
    status: 666,
  });
  // When
  try {
    const params = {
      folio: 'FOLIO123',
      date: '2022-07-30',
    };
    await getCustomerDocumentDetail(
      params,
      store.dispatch,
      store.getState,
      error => {
        throw new Error(error);
      },
    );
  } catch (error) {
    // Then
    expect(error.message).toBe('error');
  }
});
