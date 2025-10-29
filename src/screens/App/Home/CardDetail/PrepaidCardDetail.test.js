import React from 'react';
import PrepaidCardDetail from './PrepaidCardDetail';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';

import * as TRICOR001 from 'services/TRICOT/TRICOR001';
import * as TRICOR011 from 'services/TRICOT/TRICOR011';
import * as TRICOR016 from 'services/TRICOT/TRICOR016';
import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';

TRICOR001.signInWithCredentials = jest.fn();
TRICOR016.getCurrentCustomer = jest.fn();
TRICOR011.getCustomerPayments = jest.fn();
// TRICOR008.getCustomerPeriods = jest.fn();

const mockedNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {},
    }),
  };
});

test('display data and movements', async () => {
  // Given
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
  TRICOR011.getCustomerPayments.mockResolvedValue(
    mockData.TRICOR011.paymentItems,
  );

  //When
  const {getByText, getByTestId} = render(<PrepaidCardDetail />);
  //Then
  await waitFor(() => {
    expect(getByText('Cartolas')).toBeTruthy();
    expect(getByText('Movimientos')).toBeTruthy();
    expect(getByText('Últimos abonos')).toBeTruthy();
    const list = getByTestId('listPayment');
    expect(list.props.data.length).toBe(4);
  });
});

test('get error from payments endpoint', async () => {
  // Given
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  TRICOR011.getCustomerPayments.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<PrepaidCardDetail />);

  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('redirect to invoiced movements', async () => {
  // Given
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<PrepaidCardDetail />);
  fireEvent(getByText('Movimientos'), 'onPress');
  // Then
  expect(mockedNavigate).toHaveBeenCalledWith('InvoicedMovement');
});

test('redirect to cartolas', async () => {
  // Given
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<PrepaidCardDetail />);
  fireEvent(getByText('Cartolas'), 'onPress');
  // Then
  expect(mockedNavigate).toHaveBeenCalledWith('Statement');
});
