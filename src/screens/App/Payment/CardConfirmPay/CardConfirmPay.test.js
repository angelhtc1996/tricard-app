import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import CardConfirmPay from './CardConfirmPay';
import * as site from 'services/Shared/getWebPaymentSite';
import * as Api016 from 'services/TRICOT/TRICOR016';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import mockData from 'utils/test/data';

Api016.getCurrentCustomer = jest.fn();
site.getWebPaymentSite = jest.fn();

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
      params: {
        amount: 67898,
        dueDate: '25-07-2022',
      },
    }),
  };
});

const initialSetup = async () => {
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
};

test('render CardConfirmPay data', async () => {
  // Given
  await initialSetup();
  // When
  const {getByText} = render(<CardConfirmPay />);
  // Then
  await waitFor(async () => {
    expect(getByText('10344653-8')).toBeTruthy();
    expect(getByText('MARCELA')).toBeTruthy();
    expect(getByText('$67.898')).toBeTruthy();
  });
});

test('tap pay without payment method', async () => {
  // Given
  await initialSetup();
  // When
  const {getByText} = render(<CardConfirmPay />);
  fireEvent(getByText('Pagar'), 'onPress');
  // Then
  await waitFor(async () => {
    expect(getByText('Elige una opción')).toBeTruthy();
    expect(getByText('Debes elegir el medio de pago')).toBeTruthy();
  });
});

test('tap pay with option 1 payment method', async () => {
  // Given
  await initialSetup();
  site.getWebPaymentSite.mockResolvedValue('<html></html>');
  // When
  const {getByTestId, queryByText, getByText} = render(<CardConfirmPay />);
  const opt1 = getByTestId('opt1');
  fireEvent(opt1, 'onPress');
  fireEvent(getByText('Pagar'), 'onPress');

  // Then
  await waitFor(async () => {
    expect(queryByText('Elige una opción')).toBe(null);
    expect(queryByText('Debes elegir el medio de pago')).toBe(null);

    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('PaymentWebview', {
      html: '<html></html>',
    });
  });
});

test('reject payment site', async () => {
  // Given
  await initialSetup();
  site.getWebPaymentSite.mockRejectedValue('Error');
  // When
  const {getByTestId, queryByText, getByText} = render(<CardConfirmPay />);
  const opt2 = getByTestId('opt2');
  fireEvent(opt2, 'onPress');
  fireEvent(getByText('Pagar'), 'onPress');

  // Then
  await waitFor(async () => {
    expect(
      queryByText(
        'Ha ocurrido un error al realizar el pago, verifique los datos e intente de nuevo.',
      ),
    ).toBeTruthy();
  });
});
