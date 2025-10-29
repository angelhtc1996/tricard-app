import React from 'react';
import {fireEvent, waitFor, store, render} from 'utils/test/setup';
import RenegotiationStep2 from './RenegotiationStep2';

import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api079 from 'services/TRICOT/TRICOR079';
import * as Api080 from 'services/TRICOT/TRICOR080';
import * as Api081 from 'services/TRICOT/TRICOR081';
import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {
  setupBeginning,
  setupSimulation,
} from 'store/modules/renegotiations/renegotiations.actions';

Api016.getCurrentCustomer = jest.fn();
Api079.renegotiationsBeginning = jest.fn();
Api080.renegotiationsSimulation = jest.fn();
Api081.renegotiationsPayment = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {
        plan: {
          quotas: 6,
          id: '456789',
          planCode: '12234',
          termCode: 1,
          deferralCode: 1,
          tnm: 1,
          quotaAmount: 365051,
          dueDate: '2021-07-05',
          cae: 1.47,
          total: 365051,
        },
      },
    }),
  };
});

test('submit valid form', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  await store.dispatch(setupBeginning());
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  await store.dispatch(setupSimulation());
  Api081.renegotiationsPayment.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });

  // When
  const {getByText} = render(<RenegotiationStep2 />);
  const btn = getByText('Pagar');
  fireEvent(btn, 'onPress');

  // Then
  await waitFor(() => {
    const data = {
      initialAmount: 5000,
      quotas: 6,
      quotaId: 456789,
      paymentAmount: 5000,
      discountAmount: 100,
      planCode: '12234',
      termCode: 1,
      deferralCode: 1,
      email: 'marcela@tricot.cl',
      phoneNumber: '990854045',
      operationType: 'RENEGOCIACION',
      customerName: 'MARCELA TRUJILLO PORTALES',
      debtAmount: 469222,
      refinancedAmount: 132000,
      rate: 1,
      quotaAmount: 365051,
      firstPaymentDate: '2021-07-05',
      eac: 1.47,
      totalCost: 365051,
    };
    expect(Api081.renegotiationsPayment).toHaveBeenCalledTimes(1);
    expect(Api081.renegotiationsPayment).toHaveBeenCalledWith(
      expect.objectContaining(data),
      expect.anything(),
      expect.anything(),
    );
  });
});

test('submit incomplete form', async () => {
  // Given
  let data = {...mockData.TRICOR016};
  data.email = null;
  data.mobilePhoneNumber = null;
  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(setupCustomer());
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  await store.dispatch(setupBeginning());
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  await store.dispatch(setupSimulation());

  // When
  const {getByTestId, getByText} = render(<RenegotiationStep2 />);
  const btn = getByText('Pagar');
  fireEvent(btn, 'onPress');

  // Then
  await waitFor(() => {
    expect(Api081.renegotiationsPayment).toHaveBeenCalledTimes(0);
    expect(getByText('Correo electrónico requerido')).toBeTruthy();
    expect(getByText('Teléfono requerido')).toBeTruthy();
  });
});

test('submit invalid form', async () => {
  // Given
  let data = {...mockData.TRICOR016};
  data.email = null;
  data.mobilePhoneNumber = null;
  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(setupCustomer());
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  await store.dispatch(setupBeginning());
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  await store.dispatch(setupSimulation());

  // When
  const {getByText, getByPlaceholderText} = render(<RenegotiationStep2 />);
  const emailInput = getByPlaceholderText('Ingrese su correo electrónico');
  const numberInput = getByPlaceholderText('Ingrese su teléfono celular');

  fireEvent(emailInput, 'onChange', {nativeEvent: {text: 'wrongemail.com'}});
  fireEvent(numberInput, 'onChange', {nativeEvent: {text: '098677'}});

  const btn = getByText('Pagar');
  fireEvent(btn, 'onPress');

  // Then
  await waitFor(() => {
    expect(Api081.renegotiationsPayment).toHaveBeenCalledTimes(0);
    expect(getByText('Formato inválido de correo electrónico')).toBeTruthy();
    expect(
      getByText('Debes ingresar un número de teléfono válido'),
    ).toBeTruthy();
  });
});
