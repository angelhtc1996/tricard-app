import {withdrawalBeginning} from './TRICOR061';
import * as OAUTH2 from './OAUTH2';
import * as TRICOR001 from './TRICOR001';

import {store} from 'utils/test/setup';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setProduct} from 'store/modules/customer';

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
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
};

test('success withdrawal beginning', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(mockData.TRICOR061);
  // When
  const response = await withdrawalBeginning(store.dispatch, store.getState);
  // Then
  expect(response).toHaveProperty('withdrawalCustomers');
  expect(response).toHaveProperty('identificationNumber', '66271196');
  expect(response).toHaveProperty('amount', 1300000.0);
  expect(response).toHaveProperty('identificationNumber', '66271196');
  expect(response).toHaveProperty('executiveCode', 123);
  expect(response).toHaveProperty('branchCode', 711);
  expect(response).toHaveProperty('processId');
});

test('error 500 withdrawal beginning', async () => {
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
    await withdrawalBeginning(store.dispatch, store.getState, error => {
      throw new Error(error);
    });
  } catch (error) {
    // Then
    expect(error.message).toBe('api.500_error_title:api.500_error_message');
  }
});

test('get null withdrawal beginning', async () => {
  // Given
  await initialSetup();
  api.request.mockResolvedValue(null);
  // When
  const response = await withdrawalBeginning(store.dispatch, store.getState);
  expect(response).toStrictEqual(null);
});

// test('error unknown withdrawal beginning', async () => {
//   // Given
//   await initialSetup();
//   api.request.mockRejectedValue({
//     error: 'Error',
//     message: 'error',
//     status: 501,
//   });
//   // When
//   try {
//     await withdrawalBeginning(store.dispatch, store.getState, error => {
//       throw new Error(error);
//     });
//   } catch (error) {
//     // Then
//     console.log(error);
//     expect(error).toBe('error');
//   }
// });
