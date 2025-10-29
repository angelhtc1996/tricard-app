import React from 'react';
import {render, waitFor, store, fireEvent} from 'utils/test/setup';
import mockData from 'utils/test/data';

import {setupCustomer} from 'store/modules/customer/customer.actions';

import CardPay from './CardPay';
import * as Api011 from 'services/TRICOT/TRICOR011';
import * as Api012 from 'services/TRICOT/TRICOR012';
import * as Api016 from 'services/TRICOT/TRICOR016';

Api011.getCustomerPayments = jest.fn();
Api012.getCustomerBalance = jest.fn();
Api016.getCurrentCustomer = jest.fn();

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

it('Display balance data', async () => {
  //Given
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  //When
  const {getByText, getByTestId} = render(<CardPay />);

  //Then
  await waitFor(() => {
    // Monto minimo
    expect(getByTestId('minimalAmount')).toHaveTextContent('$55.000');
    // Facturado
    expect(getByTestId('balanceAmount')).toHaveTextContent('$120.000');
    //Due date
    expect(getByTestId('balanceDueDate')).toHaveTextContent('25/09/2021');
    // RUT
    expect(getByText('10344653-8')).toBeTruthy();
  });
});

it('Display last payment', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  // await store.dispatch(setupPayments());

  //When
  const {getByTestId} = render(<CardPay />);

  //Then
  await waitFor(() => {
    // Monto minimo
    expect(getByTestId('paymentResume')).toHaveTextContent(
      'Para este vencimiento has realizado pagos por un monto de $13.000',
    );
  });
});

it('try pay without option selected', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  // await store.dispatch(setupPayments());

  //When
  const {getByText} = render(<CardPay />);
  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(getByText('Debes elegir un monto a pagar.')).toBeTruthy();
  });
});

it('try pay with amount 0', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  // await store.dispatch(setupPayments());

  //When
  const {getByText, getByTestId, debug} = render(<CardPay />);

  const opt4 = getByTestId('opt4');
  fireEvent(opt4, 'onPress');

  const amountInput = getByTestId('amount');
  fireEvent(amountInput, 'onChange', {nativeEvent: {text: '0'}});

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    // debug();
    expect(getByText('El monto a pagar debe ser mayor a $0.')).toBeTruthy();
  });
});

it('try pay with amount greater than total debt', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  // await store.dispatch(setupPayments());
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);

  //When
  const {getByText, getByTestId} = render(<CardPay />);

  const opt4 = getByTestId('opt4');
  fireEvent(opt4, 'onPress');

  const amountInput = getByTestId('amount');
  fireEvent(amountInput, 'onChange', {nativeEvent: {text: '9999999'}});

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(
      getByText('El monto a pagar no debe superar deuda total.'),
    ).toBeTruthy();
  });
});

it('try pay with amount less than total debt', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);

  //When
  const {getByText, getByTestId} = render(<CardPay />);

  const opt4 = getByTestId('opt4');
  fireEvent(opt4, 'onPress');

  const amountInput = getByTestId('amount');
  fireEvent(amountInput, 'onChange', {nativeEvent: {text: '60000'}});

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('CardConfirmPay', {
      amount: '60000',
      dueDate: '2021-09-25',
    });
  });
});

it('try pay with first option', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);

  //When
  const {getByText, getByTestId} = render(<CardPay />);

  const opt1 = getByTestId('opt1');
  fireEvent(opt1, 'onPress');

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('CardConfirmPay', {
      amount: 120000,
      dueDate: '2021-09-25',
    });
  });
});

it('try pay with second option', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);

  //When
  const {getByText, getByTestId} = render(<CardPay />);

  const opt2 = getByTestId('opt2');
  fireEvent(opt2, 'onPress');

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('CardConfirmPay', {
      amount: 55000,
      dueDate: '2021-09-25',
    });
  });
});

it('try pay with third option', async () => {
  //Given
  Api011.getCustomerPayments.mockResolvedValue(mockData.TRICOR011);
  Api012.getCustomerBalance.mockResolvedValue(mockData.TRICOR012);

  //When
  const {getByText, getByTestId} = render(<CardPay />);

  const opt3 = getByTestId('opt3');
  fireEvent(opt3, 'onPress');

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('CardConfirmPay', {
      amount: 1438222,
      dueDate: '2021-09-25',
    });
  });
});
