import React from 'react';
import {render, waitFor, fireEvent, store} from 'utils/test/setup';
import Login from './Login';

import mockData from 'utils/test/data';
import {
  setupCustomer,
  resetCustomerState,
} from 'store/modules/customer/customer.actions';
import {clearCredentials, clearToken} from 'store/modules/auth/auth.actions';

import * as moduleApp from 'store/modules/app';

import * as ApiOauth from 'services/TRICOT/OAUTH2';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';

ApiOauth.getAccessToken = jest.fn();
Api001.signInWithCredentials = jest.fn();
Api016.getCurrentCustomer = jest.fn();

moduleApp.setAppIsLoading = jest.fn();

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

test('submit form with rut and password', async () => {
  // Given
  ApiOauth.getAccessToken.mockResolvedValue({
    token_type: 'bearer',
    access_token: 'mtWr0B1pU1AA3Z8wtxMdqAE1mcMsYNTi',
    expires_in: 7200,
  });

  // When
  const {getByTestId, getByText} = render(<Login />);

  const rutElem = getByTestId('rut');
  fireEvent(rutElem, 'onChange', {nativeEvent: {text: '162418335'}});

  const passwordElem = getByTestId('password');
  fireEvent(passwordElem, 'onChange', {nativeEvent: {text: '1234'}});

  const recap = getByTestId('recaptcha');
  fireEvent(recap, 'onReceiveToken', 'aabbccdd');

  const buttonElem = getByText('Ingresar');
  fireEvent(buttonElem, 'onPress');

  // Then
  await waitFor(() => {
    expect(ApiOauth.getAccessToken).toHaveBeenCalledTimes(1);
    expect(Api001.signInWithCredentials).toHaveBeenCalledTimes(1);
  });
});

test('submit form without password', async () => {
  // Given

  // When
  const {getByTestId, getByText} = render(<Login />);

  const rutElem = getByTestId('rut');
  fireEvent(rutElem, 'onChange', {nativeEvent: {text: '162418335'}});

  const buttonElem = getByText('Ingresar');
  fireEvent(buttonElem, 'onPress');

  // Then
  await waitFor(() => {
    const passError = getByText('Debes ingresar una contraseña válida.');
    expect(ApiOauth.getAccessToken).toHaveBeenCalledTimes(0);
    expect(Api001.signInWithCredentials).toHaveBeenCalledTimes(0);
    expect(passError).toBeTruthy();
  });
});

test('submit form with invalid password', async () => {
  // Given

  // When
  const {getByTestId, getByText} = render(<Login />);

  const rutElem = getByTestId('rut');
  fireEvent(rutElem, 'onChange', {nativeEvent: {text: '162418335'}});

  const passwordElem = getByTestId('password');
  fireEvent(passwordElem, 'onChange', {nativeEvent: {text: '12'}});

  const buttonElem = getByText('Ingresar');
  fireEvent(buttonElem, 'onPress');

  // Then
  await waitFor(() => {
    const passError = getByText('Debes ingresar una contraseña válida.');
    expect(ApiOauth.getAccessToken).toHaveBeenCalledTimes(0);
    expect(Api001.signInWithCredentials).toHaveBeenCalledTimes(0);
    expect(passError).toBeTruthy();
  });
});

test('submit form without rut', async () => {
  // Given

  // When
  const {getByTestId, getByText} = render(<Login />);

  const passwordElem = getByTestId('password');
  fireEvent(passwordElem, 'onChange', {nativeEvent: {text: '1234'}});

  const buttonElem = getByText('Ingresar');
  fireEvent(buttonElem, 'onPress');

  // Then
  await waitFor(() => {
    const rutError = getByText('Debes ingresar tu RUT.');

    expect(ApiOauth.getAccessToken).toHaveBeenCalledTimes(0);
    expect(Api001.signInWithCredentials).toHaveBeenCalledTimes(0);
    expect(rutError).toBeTruthy();
  });
});

test('submit invalid rut', async () => {
  // Given

  // When
  const {getByTestId, getByText} = render(<Login />);

  const rutElem = getByTestId('rut');
  fireEvent(rutElem, 'onChange', {nativeEvent: {text: '162418336'}});

  const buttonElem = getByText('Ingresar');
  fireEvent(buttonElem, 'onPress');

  // Then
  await waitFor(() => {
    const rutError = getByText('Tu RUT no parece tener un formato válido.');

    expect(ApiOauth.getAccessToken).toHaveBeenCalledTimes(0);
    expect(Api001.signInWithCredentials).toHaveBeenCalledTimes(0);
    expect(rutError).toBeTruthy();
  });
});

test('display Hi > user loggedin', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<Login />);
  const hiElem = getByText('Hola MARCELA');
  // const notMe = getByText('No soy MARCELA');
  // fireEvent(notMe, 'onPress');
  // Then
  await waitFor(() => {
    expect(hiElem).toBeTruthy();
  });
});

test('redirect to forget password', () => {
  // Given

  // When
  const {getByText} = render(<Login />);

  fireEvent(getByText('¿Olvidaste tu contraseña?'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledWith('RecoverPassword');
});

test('redirect to branches', () => {
  // Given

  // When
  const {getByText} = render(<Login />);

  fireEvent(getByText('Sucursales'), 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledWith('Branch');
});
