import React from 'react';
import {render, store, fireEvent, waitFor} from 'utils/test/setup';
import EditPhone from './EditPhone';

import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';

import * as Api052 from 'services/TRICOT/TRICOR052';
import * as Api016 from 'services/TRICOT/TRICOR016';

Api052.createOTP = jest.fn();
Api016.getCurrentCustomer = jest.fn();

const testID = 'phone';

test('submit valid phone', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText, queryByText, getByTestId} = render(<EditPhone />);
  const phoneInput = getByTestId(testID);
  const buttonElem = getByText('Siguiente');

  fireEvent(phoneInput, 'onChange', {
    nativeEvent: {text: '982443979'},
  });

  fireEvent(buttonElem, 'onPress', {});

  // Then
  await waitFor(() => {
    const errorText = queryByText(
      'Debes ingresar un número de teléfono distinto al actual',
    );
    expect(Api052.createOTP).toHaveBeenCalledTimes(1);
    expect(errorText).toBe(null);
  });
});

test('submit new phone equal previous', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  console.log(store.getState().customer.data.mobilePhoneNumber);
  // When
  const {getByTestId, getByText} = render(<EditPhone />);
  const phoneInput = getByTestId(testID);
  const buttonElem = getByText('Siguiente');

  fireEvent(phoneInput, 'onChange', {
    nativeEvent: {text: '990854045'},
  });

  fireEvent(buttonElem, 'onPress', {});

  // Then
  await waitFor(() => {
    const errorText = getByText(
      'Debes ingresar un número de teléfono distinto al actual',
    );
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});

test('submit invalid phone', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByTestId, getByText} = render(<EditPhone />);
  const phoneInput = getByTestId(testID);
  const buttonElem = getByText('Siguiente');

  fireEvent(phoneInput, 'onChange', {
    nativeEvent: {text: '182443979'},
  });
  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText('Debes ingresar un número de teléfono válido');
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});

test('submit short phone number', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByTestId, getByText} = render(<EditPhone />);
  const phoneInput = getByTestId(testID);
  const buttonElem = getByText('Siguiente');

  fireEvent(phoneInput, 'onChange', {
    nativeEvent: {text: '98244'},
  });
  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText('Debes ingresar un número de teléfono válido');
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});

test('submit without phone number', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<EditPhone />);
  const buttonElem = getByText('Siguiente');

  fireEvent(buttonElem, 'press', {});

  // Then
  await waitFor(() => {
    const errorText = getByText('El campo es requerido');
    expect(Api052.createOTP).toHaveBeenCalledTimes(0);
    expect(errorText).toBeTruthy();
  });
});
