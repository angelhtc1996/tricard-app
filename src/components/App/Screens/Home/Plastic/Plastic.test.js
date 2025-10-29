import React from 'react';
import {render, fireEvent, waitFor, store} from 'utils/test/setup';
import Plastic from './Plastic';

import * as Api078 from 'services/TRICOT/TRICOR078';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import mockData from 'utils/test/data';
import {setupUserAuth} from 'store/modules/auth/auth.actions';

import * as decryptCard from 'utils/utils/decryptCardData';

Api078.getCreditCardData = jest.fn();
Api001.signInWithCredentials = jest.fn();
Api016.getCurrentCustomer = jest.fn();

decryptCard.decryptCardData = jest.fn();

const initialSetup = async () => {
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());
};

test('hide options', async () => {
  // Given
  await initialSetup();

  //When
  const {queryByText} = render(
    <Plastic displayBtnData={false} showExpiredDate={false} showCVV={false} />,
  );

  //Then
  await waitFor(() => {
    expect(queryByText('Mostrar datos')).toBe(null);
    expect(queryByText('CVV')).toBe(null);
    expect(queryByText('Fecha de expiración')).toBe(null);
  });
});

test('call service', async () => {
  // Given
  await initialSetup();
  Api078.getCreditCardData.mockResolvedValue(mockData.TRICOR078);
  const data = {cvv: '456', fechaVto: '1025', pan: '1234 1234 5678 5678'};
  decryptCard.decryptCardData.mockResolvedValue(
    ' ' + JSON.stringify(data) + ' ',
  );
  // When
  const {getByText} = render(
    <Plastic displayBtnData={true} showExpiredDate={true} showCVV={true} />,
  );
  const btnElem = getByText('Mostrar datos');
  fireEvent(btnElem, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api078.getCreditCardData).toHaveBeenCalledTimes(1);
    expect(getByText('10/25')).toBeTruthy();
    expect(getByText('1234 1234 5678 5678')).toBeTruthy();
    expect(getByText('Se ocultarán en 60')).toBeTruthy();
  });
});

test('decrypt error', async () => {
  // Given
  await initialSetup();

  Api078.getCreditCardData.mockResolvedValue(mockData.TRICOR078);
  // const data = {cvv: '456', fechaVto: '1025', pan: '1234 1234 5678 5678'};
  decryptCard.decryptCardData.mockRejectedValue('Error');

  // When
  const {getByText} = render(<Plastic displayBtnData={true} />);
  const btnElem = getByText('Mostrar datos');
  fireEvent(btnElem, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api078.getCreditCardData).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Ocurrió un error al intentar mostrar sus datos. Inténtelo nuevamente',
      ),
    ).toBeTruthy();
  });
});

test('service with error', async () => {
  // Given
  await initialSetup();

  Api078.getCreditCardData.mockRejectedValue(
    new Error('api.500_error_title:api.500_error_message'),
  );

  // When
  const {getByText, debug} = render(<Plastic displayBtnData={true} />);
  const btnElem = getByText('Mostrar datos');
  fireEvent(btnElem, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api078.getCreditCardData).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});
