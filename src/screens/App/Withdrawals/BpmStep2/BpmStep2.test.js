import React from 'react';
import {render, fireEvent, waitFor, store} from 'utils/test/setup';
import BpmStep2 from './BpmStep2';

import mockData from 'utils/test/data';
import * as Api062 from 'services/TRICOT/TRICOR062';
import * as Api056 from 'services/TRICOT/TRICOR056';
import {setupWithdrawalsSimulation} from 'store/modules/withdrawal/withdrawal.actions';
import * as withdrawal from 'store/modules/withdrawal';

Api056.getInsurances = jest.fn();

Api062.withdrawalsSimulation = jest.fn();
withdrawal.setwithdrawalData = jest.fn();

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

it('display info according plan', async () => {
  //Given
  Api062.withdrawalsSimulation.mockResolvedValue(mockData.TRICOR062);
  const params = {
    amount: 500000,
    quota: 4,
    deferral: 1,
  };
  //When
  await store.dispatch(setupWithdrawalsSimulation(params));
  const {getByText} = render(<BpmStep2 />);

  //Then
  await waitFor(() => {
    expect(getByText('Valor cuota por 4 meses')).toBeTruthy();
    // Cantidad solicitada
    expect(getByText('$500.000')).toBeTruthy();
    // Costo total del credito
    expect(getByText('$523.092')).toBeTruthy();
    // Cuota mensual
    expect(getByText('$130.773')).toBeTruthy();
  });
});

it('click continue to next step', async () => {
  //Given
  Api062.withdrawalsSimulation.mockResolvedValue(mockData.TRICOR062);
  const params = {
    amount: 500000,
    quota: 4,
    deferral: 1,
  };
  //When
  await store.dispatch(setupWithdrawalsSimulation(params));
  const {getByText} = render(<BpmStep2 />);

  const btnNext = getByText('Siguiente');
  fireEvent(btnNext, 'onPress');

  //Then
  await waitFor(() => {
    const data = {
      plan: {
        id: '47132121',
        planCode: 22,
        planName: '22 - AVANCE EN CUOTAS WEB',
        quotas: 4,
        quotaAmount: 130773,
        total: 523092,
        rate: null,
        termCode: 4,
        deferralCode: 1,
        deferralName: '1 - SIN DIFERIMIENTO  |  21.98',
        dueDate: '2022-06-05',
        tnm: 1.6,
        cae: 21.98,
      },
    };
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledTimes(1);
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledWith(data);
  });
});

it('display cae info', () => {
  // Given

  //When
  const {getByText, getByTestId} = render(<BpmStep2 />);
  const caeBtn = getByTestId('caeInfo');

  fireEvent(caeBtn, 'onPress');
  //Then
  expect(
    getByText(
      'La Carga Anual Equivalente (CAE) es un indicador porcentual, que incluye los intereses y gastos asociados al crédito expresados en forma anual que permiten comparar en forma objetiva el costo del crédito entre entidades.',
    ),
  ).toBeTruthy();
});

it('display credit info', () => {
  // Given

  //When
  const {getByText, getByTestId} = render(<BpmStep2 />);
  const caeBtn = getByTestId('creditInfo');

  fireEvent(caeBtn, 'onPress');
  //Then
  expect(
    getByText(
      'El monto total que debe asumir el Consumidor, y que corresponde a la suma de todos los pagos periódicos definidos como Valor de la Cuota en función del plazo acordado.',
    ),
  ).toBeTruthy();
});

it('display availables insurances', async () => {
  // Given
  await store.dispatch(withdrawal.setLifeInsuranceValue(true));
  await store.dispatch(withdrawal.setCreditLifeInsuranceValue(false));
  await store.dispatch(withdrawal.setUnemploymentInsuranceValue(false));
  //When
  const {getByText, queryByText} = render(<BpmStep2 />);

  //Then
  expect(getByText('Seguros voluntarios incluidos')).toBeTruthy();
  expect(getByText('Vida')).toBeTruthy();
  expect(queryByText('Desgravamen')).toBe(null);
  expect(queryByText('Cesantia')).toBe(null);
});

it('go to step1', async () => {
  // Given

  //When
  const {getByText} = render(<BpmStep2 />);
  fireEvent(getByText('Volver'), 'onPress');
  //Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('BpmStep1');
});
