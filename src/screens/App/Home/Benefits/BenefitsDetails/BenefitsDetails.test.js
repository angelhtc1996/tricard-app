import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import BenefitsDetails from './BenefitsDetails';

import {setBenefit} from 'store/modules/benefits';
import mockData from 'utils/test/data';

// apiBenefits.getBenefits = jest.fn();
import * as rn from 'react-native';
rn.Linking = {
  openURL: jest.fn(),
  canOpenURL: jest.fn(),
};

const mockedNavigate = jest.fn();
const mockedBackNavigate = jest.fn();
const mockedResetNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      goBack: mockedBackNavigate,
      reset: mockedResetNavigate,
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

test('display benefit data', async () => {
  // Given
  const data = mockData.benefits.response[0];
  await store.dispatch(setBenefit(data));
  // When
  const {getByTestId, queryByTestId} = render(<BenefitsDetails />);

  // Then
  expect(getByTestId('title')).toHaveTextContent('Faber Castell');
  expect(getByTestId('date')).toHaveTextContent(
    'Disponible hasta el 30-06-2022',
  );
  expect(getByTestId('address')).toHaveTextContent('Online');
  expect(queryByTestId('phone')).toBe(null);
  expect(queryByTestId('email')).toBe(null);
  expect(getByTestId('web')).toHaveTextContent('https://www.faber-castell.cl/');
});

test('display benefit data', async () => {
  // Given
  let data = {...mockData.benefits.response[0]};
  data.telefono = '951751878';
  data.email = 'hola@faber.cl';
  await store.dispatch(setBenefit(data));
  // When
  const {getByTestId, queryByTestId} = render(<BenefitsDetails />);

  // Then
  expect(getByTestId('title')).toHaveTextContent('Faber Castell');
  expect(getByTestId('date')).toHaveTextContent(
    'Disponible hasta el 30-06-2022',
  );
  expect(getByTestId('address')).toHaveTextContent('Online');
  expect(getByTestId('phone')).toHaveTextContent('951751878');
  expect(getByTestId('email')).toHaveTextContent('hola@faber.cl');
  expect(getByTestId('web')).toHaveTextContent('https://www.faber-castell.cl/');
});

test('redirect to conditions', async () => {
  // Given
  let data = {...mockData.benefits.response[0]};
  await store.dispatch(setBenefit(data));
  // When
  const {getByTestId} = render(<BenefitsDetails />);
  fireEvent(getByTestId('conditions'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('ConditionDetails', {
    mode: 1,
    title: 'Condiciones comerciales',
    resource:
      'Oferta disponible solo pagando con tu tarjeta Tricot Visa, descuento se efectúa al realizar el pago. Descuento aplica todos los días de la semana pagando con tarjetas emitidas por TRICARD S.A. en www.faber-castell.cl. No acumulable con otras ofertas y promociones. Descuento no aplica en costos de envíos. Oferta válida hasta el 30-06-2022.',
  });
});

test('redirect to terms and conditions', async () => {
  // Given
  let data = {...mockData.benefits.response[0]};
  await store.dispatch(setBenefit(data));
  // When
  const {getByTestId} = render(<BenefitsDetails />);
  fireEvent(getByTestId('terms'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('ConditionDetails', {
    mode: 2,
    title: 'Términos y condiciones',
    resource:
      'http://tricotbeneficioscert.celmedia.cl/wp-content/uploads/2019/10/T%C3%A9rminos-y-condiciones-v.4.pdf',
  });
});

test('redirect to terms and conditions', async () => {
  // Given
  let data = {...mockData.benefits.response[0]};
  await store.dispatch(setBenefit(data));
  // When
  const {getByText, getByTestId} = render(<BenefitsDetails />);
  fireEvent(getByText('Usar promoción'), 'onPress');

  // Then
  expect(getByTestId('image').props.source.uri).toBe(
    'https://www.tricard.cl/wp-content/uploads/2021/09/cupon_tricot_faber-1.jpg',
  );
});

test('redirect to social link > facebook', async () => {
  // Given
  let data = {...mockData.benefits.response[0]};
  await store.dispatch(setBenefit(data));
  rn.Linking.canOpenURL.mockResolvedValue(true);
  // When
  const {getByTestId} = render(<BenefitsDetails />);
  fireEvent(getByTestId('face'), 'onPress');

  // Then
  expect(rn.Linking.canOpenURL).toHaveBeenCalledTimes(1);
  // expect(rn.Linking.openURL).toHaveBeenCalledTimes(100);
  // expect(rn.Linking.openURL).toHaveBeenCalledWith(
  //   'https://www.facebook.com/faberchilefans',
  // );
});
