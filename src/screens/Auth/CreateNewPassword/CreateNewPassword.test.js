import React from 'react';
import {render, fireEvent, waitFor} from 'utils/test/setup';
import CreateNewPassword from './CreateNewPassword';

import * as Api004 from 'services/TRICOT/TRICOR004';
Api004.generateCustomerPassword = jest.fn();

test('submit valid form', async () => {
  // Given
  Api004.generateCustomerPassword.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByTestId, getByText, debug} = render(<CreateNewPassword />);

  const codeInput = getByTestId('code');
  const newPasswordInput = getByTestId('password');
  const confirmInput = getByTestId('confirm');

  fireEvent(codeInput, 'onChange', {nativeEvent: {text: '12345'}});
  fireEvent(newPasswordInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4321'}});
  const submitBtn = getByText('Cambiar Contraseña');

  // debug();
  //Then
  await waitFor(() => {
    fireEvent(submitBtn, 'onPress', {});
    expect(Api004.generateCustomerPassword).toHaveBeenCalledTimes(1);
  });
});

test('submit invalid code', async () => {
  // Given
  Api004.generateCustomerPassword.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByTestId, getByText, debug} = render(<CreateNewPassword />);

  const codeInput = getByTestId('code');
  const newPasswordInput = getByTestId('password');
  const confirmInput = getByTestId('confirm');

  fireEvent(codeInput, 'onChange', {nativeEvent: {text: '123'}});
  fireEvent(newPasswordInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '4321'}});
  const submitBtn = getByText('Cambiar Contraseña');

  // debug();
  //Then
  await waitFor(() => {
    fireEvent(submitBtn, 'onPress', {});
    expect(Api004.generateCustomerPassword).toHaveBeenCalledTimes(0);
  });
});

test('submit different passwords', async () => {
  // Given
  Api004.generateCustomerPassword.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByTestId, getByText, debug} = render(<CreateNewPassword />);

  const codeInput = getByTestId('code');
  const newPasswordInput = getByTestId('password');
  const confirmInput = getByTestId('confirm');

  fireEvent(codeInput, 'onChange', {nativeEvent: {text: '12345'}});
  fireEvent(newPasswordInput, 'onChange', {nativeEvent: {text: '4321'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '9876'}});
  const submitBtn = getByText('Cambiar Contraseña');

  // debug();
  //Then
  await waitFor(() => {
    fireEvent(submitBtn, 'onPress', {});
    expect(Api004.generateCustomerPassword).toHaveBeenCalledTimes(0);
    expect(
      getByText(
        'Al validar las nuevas contraseñas,se encontró que estas no coinciden.',
      ),
    ).toBeTruthy();
  });
});

test('submit invalid passwords < 4 characters', async () => {
  // Given
  Api004.generateCustomerPassword.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByTestId, getByText, debug} = render(<CreateNewPassword />);

  const codeInput = getByTestId('code');
  const newPasswordInput = getByTestId('password');
  const confirmInput = getByTestId('confirm');

  fireEvent(codeInput, 'onChange', {nativeEvent: {text: '12345'}});
  fireEvent(newPasswordInput, 'onChange', {nativeEvent: {text: '123'}});
  fireEvent(confirmInput, 'onChange', {nativeEvent: {text: '123'}});
  const submitBtn = getByText('Cambiar Contraseña');

  // debug();
  //Then
  await waitFor(() => {
    fireEvent(submitBtn, 'onPress', {});
    expect(Api004.generateCustomerPassword).toHaveBeenCalledTimes(0);
  });
});
