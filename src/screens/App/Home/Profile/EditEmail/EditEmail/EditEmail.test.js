import React from 'react';
import {render, store, fireEvent, waitFor} from 'utils/test/setup';
import EditEmail from './EditEmail';

import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';

import * as Api052 from 'services/TRICOT/TRICOR052';
import * as Api016 from 'services/TRICOT/TRICOR016';

Api052.createOTP = jest.fn();
Api016.getCurrentCustomer = jest.fn();

const successResponse = {
  code: 0,
  description: 'Success',
  instanceId: 123456,
  maskedDestination: 'XXXXX4321',
};

test('submit valid email', async () => {
  // Given
  Api052.createOTP.mockResolvedValue(successResponse);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByTestId, getByText, queryByText} = render(<EditEmail />);
  const emailInput = getByTestId('email');
  const buttonElem = getByText('Siguiente');

  fireEvent(emailInput, 'onChange', {
    nativeEvent: {text: 'esteban@ionix.cl'},
  });
  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = queryByText(
      'Debes ingresar un correo electrónico distinto al actual',
    );
    expect(Api052.createOTP).toHaveBeenCalledTimes(1);
    expect(errorText).toBe(null);
  });
});

test('submit new email equal previous', async () => {
  // Given
  Api052.createOTP.mockResolvedValue(successResponse);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByTestId, getByText} = render(<EditEmail />);
  const emailInput = getByTestId('email');
  const buttonElem = getByText('Siguiente');

  fireEvent(emailInput, 'onChange', {
    nativeEvent: {text: 'marcela@tricot.cl'},
  });
  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText(
      'Debes ingresar un correo electrónico distinto al actual',
    );
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});

test('submit invalid email', async () => {
  // Given
  Api052.createOTP.mockResolvedValue(successResponse);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByTestId, getByText} = render(<EditEmail />);
  const emailInput = getByTestId('email');
  const buttonElem = getByText('Siguiente');

  fireEvent(emailInput, 'onChange', {
    nativeEvent: {text: 'wrongemail.com'},
  });
  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText('Debes ingresar un correo electrónico válido');
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});

test('submit without email', async () => {
  // Given
  Api052.createOTP.mockResolvedValue(successResponse);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<EditEmail />);
  const buttonElem = getByText('Siguiente');

  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText('El correo es requerido');
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});
