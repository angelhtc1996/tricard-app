import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import NoWithdrawals from './NoWithdrawals';

const mockedNavigate = jest.fn();
const mockedReset = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      reset: mockedReset,
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {
        message: 'No cumples con las políticas crediticias.',
      },
    }),
  };
});

test('display info no withdrawals', () => {
  // Given

  // When
  const {getByText, debug} = render(<NoWithdrawals />);
  expect(getByText('Evaluación crediticia')).toBeTruthy();
  expect(
    getByText(
      'La tarjeta de Crédito Tricot Visa permite optar a realizar un avance en efectivo bajo los siguientes requisitos de aprobación:',
    ),
  ).toBeTruthy();
  expect(getByText('1. No tener una renegociación vigente.')).toBeTruthy();
  expect(getByText('2. Cuentas Al día y sin Bloqueos vigentes.')).toBeTruthy();
  expect(getByText('3. Sin informes comerciales vigentes.')).toBeTruthy();
  expect(
    getByText(
      '4. Aprobar la evaluación de niveles de riesgo vigente. Esta evaluación incluye entre otras, variables de antigüedad de la cuenta, comportamiento de pagos y otras.',
    ),
  ).toBeTruthy();
  expect(getByText('No cumples con las políticas crediticias.')).toBeTruthy();
});

test('back home', () => {
  //Given
  // When
  const {getByText} = render(<NoWithdrawals />);
  const backBtn = getByText('Volver');
  fireEvent(backBtn, 'onPress');
  //Then
  expect(mockedReset).toHaveBeenCalledTimes(1);
  expect(mockedReset).toHaveBeenCalledWith({
    index: 0,
    routes: [{name: 'Home'}],
  });
});
