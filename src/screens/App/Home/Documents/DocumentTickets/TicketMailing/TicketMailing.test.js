import React from 'react';

import * as TRICOR060 from 'services/TRICOT/TRICOR060';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import TicketMailing from './TicketMailing';
TRICOR060.sendFolioDocument = jest.fn();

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
        folio: 1234,
      },
    }),
  };
});

test('send email, call api', async () => {
  // Given

  //When
  const {getByPlaceholderText, getByText} = render(<TicketMailing />);
  const emailInput = getByPlaceholderText('Ingresa email');
  const btn = getByText('Enviar');
  fireEvent(emailInput, 'onChange', {
    nativeEvent: {text: 'esteban@gmail.com'},
  });
  fireEvent(btn, 'onPress');
  //Then
  await waitFor(() => {
    expect(TRICOR060.sendFolioDocument).toHaveBeenCalledTimes(1);
  });
});

test('not send email, email invalid', async () => {
  // Given

  //When
  const {getByPlaceholderText, getByText} = render(<TicketMailing />);
  const emailInput = getByPlaceholderText('Ingresa email');
  const btn = getByText('Enviar');
  fireEvent(emailInput, 'onChange', {
    nativeEvent: {text: 'esteban'},
  });
  fireEvent(btn, 'onPress');
  //Then
  await waitFor(() => {
    expect(TRICOR060.sendFolioDocument).toHaveBeenCalledTimes(0);
    expect(getByText('El email tiene un formato no válido')).toBeTruthy();
  });
});

test('not send email, email empty', async () => {
  // Given

  //When
  const {getByPlaceholderText, getByText} = render(<TicketMailing />);
  const btn = getByText('Enviar');
  fireEvent(btn, 'onPress');
  //Then
  await waitFor(() => {
    expect(TRICOR060.sendFolioDocument).toHaveBeenCalledTimes(0);
    expect(getByText('Ingresa tu email')).toBeTruthy();
  });
});
