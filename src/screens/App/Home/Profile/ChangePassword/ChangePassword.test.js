import React from 'react';
import {store, render, fireEvent, waitFor} from 'utils/test/setup';
import ChangePassword from './ChangePassword';
import * as Api005 from 'services/TRICOT/TRICOR005';

Api005.customerUpdatePassword = jest.fn();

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

test('Add new password different to confirm password', async () => {
  // Given

  // When
  const {getByTestId, getByText, debug} = render(<ChangePassword />);

  const currentInput = getByTestId('current');
  const newInput = getByTestId('new');
  const confirmInput = getByTestId('confirm');

  fireEvent(currentInput, 'onChange', {nativeEvent: {text: '1234'}});
  fireEvent(newInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4324'}});

  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');
  // debug();
  // Then
  await waitFor(() => {
    expect(getByText('Debe ser similar a nueva contraseña')).toBeTruthy();
  });
});

test('Send current password empty', async () => {
  // Given

  // When
  const {getByText} = render(<ChangePassword />);

  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');

  // Then
  await waitFor(() => {
    expect(getByText('Contraseña actual es requerida')).toBeTruthy();
  });
});

test('Send current password invalid format', async () => {
  // Given

  // When
  const {getByText, getByTestId} = render(<ChangePassword />);
  const currentInput = getByTestId('current');

  fireEvent(currentInput, 'onChange', {nativeEvent: {text: '12'}});
  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');

  // Then
  await waitFor(() => {
    expect(
      getByText('Formato incorrecto, debe tener 4 caracteres'),
    ).toBeTruthy();
  });
});

test('Submit valid passwords', async () => {
  // Given
  Api005.customerUpdatePassword.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByTestId, getByText} = render(<ChangePassword />);

  const currentInput = getByTestId('current');
  const newInput = getByTestId('new');
  const confirmInput = getByTestId('confirm');

  fireEvent(currentInput, 'onChange', {nativeEvent: {text: '1234'}});
  fireEvent(newInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4321'}});

  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');
  // debug();
  // Then
  await waitFor(() => {
    expect(Api005.customerUpdatePassword).toHaveBeenCalledTimes(1);
    fireEvent(getByText('Volver al inicio'), 'onPress');
  });

  await waitFor(() => {
    expect(mockedResetNavigate).toHaveBeenCalledTimes(1);
    expect(mockedResetNavigate).toHaveBeenCalledWith({
      index: 0,
      routes: [{name: 'Home'}],
    });
  });
});

test('get error 500 from service TRICOR005', async () => {
  // Given
  Api005.customerUpdatePassword.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByTestId, getByText} = render(<ChangePassword />);

  const currentInput = getByTestId('current');
  const newInput = getByTestId('new');
  const confirmInput = getByTestId('confirm');

  fireEvent(currentInput, 'onChange', {nativeEvent: {text: '1234'}});
  fireEvent(newInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4321'}});

  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');
  // debug();
  // Then
  await waitFor(() => {
    expect(Api005.customerUpdatePassword).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('get null from service TRICOR005', async () => {
  // Given
  Api005.customerUpdatePassword.mockResolvedValue(null);
  // When
  const {getByTestId, getByText} = render(<ChangePassword />);

  const currentInput = getByTestId('current');
  const newInput = getByTestId('new');
  const confirmInput = getByTestId('confirm');

  fireEvent(currentInput, 'onChange', {nativeEvent: {text: '1234'}});
  fireEvent(newInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4321'}});

  const btn = getByText('Guardar Cambios');

  fireEvent(btn, 'onPress');
  // debug();
  // Then
  await waitFor(() => {
    expect(Api005.customerUpdatePassword).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'No se ha podido cambiar tu contraseña. Por favor inténtalo más tarde.',
      ),
    ).toBeTruthy();
  });
});
