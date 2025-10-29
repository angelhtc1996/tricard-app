import React from 'react';
import Menu from './Menu';

import * as TRICOR001 from 'services/TRICOT/TRICOR001';
import * as TRICOR016 from 'services/TRICOT/TRICOR016';
import * as TRICOR067 from 'services/TRICOT/TRICOR067';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import {setProduct} from 'store/modules/customer';
import store from 'store';
import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';

import {openUrlAction} from 'utils/utils/openUrlAction';

jest.mock('utils/utils/openUrlAction', () => {
  return {
    openUrlAction: jest.fn(),
  };
});

TRICOR067.signOut = jest.fn();
TRICOR001.signInWithCredentials = jest.fn();
TRICOR016.getCurrentCustomer = jest.fn();

const initialSetup = async () => {
  TRICOR067.signOut.mockResolvedValue({code: 0, description: 'SUCCESS'});
  TRICOR001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
};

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
  };
});

test('display options credit card', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 1}));
  // When
  const {getByText} = render(<Menu />);

  // Then
  expect(getByText('Mis Beneficios')).toBeTruthy();
  expect(getByText('Mis documentos')).toBeTruthy();
  expect(getByText('Estados de cuenta')).toBeTruthy();
  expect(getByText('Mis pagos')).toBeTruthy();
  expect(getByText('Sucursales')).toBeTruthy();
  expect(getByText('Contacto')).toBeTruthy();
});

test('display options prepaid card', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByText} = render(<Menu />);

  // Then
  expect(getByText('Mis Beneficios')).toBeTruthy();
  expect(getByText('Mis documentos')).toBeTruthy();
  expect(getByText('Cartolas')).toBeTruthy();
  expect(getByText('Mis abonos')).toBeTruthy();
  expect(getByText('Sucursales')).toBeTruthy();
  expect(getByText('Contacto')).toBeTruthy();
});

test('redirect page', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByTestId} = render(<Menu />);

  fireEvent(getByTestId('menu.benefits'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('Benefits');
});

test('redirect to user profile', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByTestId} = render(<Menu />);

  fireEvent(getByTestId('profile'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('ProfileMenu');
});

test('redirect to home', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByTestId} = render(<Menu />);

  fireEvent(getByTestId('closeIcon'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('Home');
});

test('call phone', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));

  // When

  const {getByTestId} = render(<Menu />);

  // Then
  fireEvent(getByTestId('menu.contact'), 'onPress');

  expect(openUrlAction).toHaveBeenCalledTimes(1);
  expect(openUrlAction).toHaveBeenCalledWith('phone', '600 450 5500');
});

test('call sign out', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByText} = render(<Menu />);

  const btnSignOut = getByText('Cerrar sesión');
  fireEvent(btnSignOut, 'onPress');
  // Then
  await waitFor(() => {
    const btnExit = getByText('Salir');
    fireEvent(btnExit, 'onPress');
  });
  await waitFor(() => {
    expect(TRICOR067.signOut).toHaveBeenCalledTimes(1);
  });
});

test('cancel sign out', async () => {
  // Given
  await initialSetup();
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  const {getByText} = render(<Menu />);

  const btnSignOut = getByText('Cerrar sesión');
  fireEvent(btnSignOut, 'onPress');
  // Then
  await waitFor(() => {
    const btnCancel = getByText('Cancelar');
    fireEvent(btnCancel, 'onPress');
  });
  await waitFor(() => {
    expect(TRICOR067.signOut).toHaveBeenCalledTimes(0);
  });
});
