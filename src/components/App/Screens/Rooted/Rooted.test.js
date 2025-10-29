import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import Rooted from './Rooted';
import * as rn from 'react-native';

rn.BackHandler.exitApp = jest.fn();
test('display alert and close app', () => {
  // Given

  // When
  const {getByText} = render(<Rooted />);
  const exitBtn = getByText('Salir');
  fireEvent(exitBtn, 'onPress');
  // Then
  expect(getByText('Error de seguridad')).toBeTruthy();
  expect(
    getByText(
      'Para proteger tus datos y transacciones nuestra app Tricot Visa no está disponible para teléfonos modificados por Rooteo o Jailbreak.',
    ),
  ).toBeTruthy();
  expect(rn.BackHandler.exitApp).toHaveBeenCalledTimes(1);
});
