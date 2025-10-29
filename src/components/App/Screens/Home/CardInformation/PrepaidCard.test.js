import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import PrepaidCard from './PrepaidCard';

import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api019 from 'services/TRICOT/TRICOR019';
import * as Api001 from 'services/TRICOT/TRICOR001';
Api001.signInWithCredentials = jest.fn();
Api016.getCurrentCustomer = jest.fn();
Api019.getCustomerNonInvoicedMovements = jest.fn();

import mockData from 'utils/test/data';
import {
  setupCustomer,
  setupNonInvoicedMovements,
} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';

test('call non invoiced movements endpoint', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
  const props = {
    entityCode: 1,
    productCode: 3,
    onLoader: jest.fn(),
    loaderCancel: jest.fn(),
    openPage: jest.fn(),
  };
  // When
  const {getByText} = render(
    <PrepaidCard
      entityCode={props.entityCode}
      productCode={props.productCode}
      onLoader={props.onLoader}
      loaderCancel={props.loaderCancel}
      openPage={props.openPage}
    />,
  );
  fireEvent(getByText('Ver tarjeta'), 'onPress');
  // Then
  await waitFor(() => {
    expect(getByText('Ver tarjeta')).toBeTruthy();
    expect(props.openPage).toHaveBeenCalledTimes(1);
    expect(props.openPage).toHaveBeenCalledWith('PrepaidCardDetail');
  });
});

test('redirect to non invoiced movements', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api019.getCustomerNonInvoicedMovements.mockResolvedValue(
    mockData.TRICOR019.nonInvoicedMovementItems,
  );
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupNonInvoicedMovements());

  // When
  const props = {
    entityCode: 1,
    productCode: 3,
    onLoader: jest.fn(),
    loaderCancel: jest.fn(),
    openPage: jest.fn(),
  };

  const {getByText} = render(
    <PrepaidCard
      entityCode={props.entityCode}
      productCode={props.productCode}
      onLoader={props.onLoader}
      loaderCancel={props.loaderCancel}
      openPage={props.openPage}
    />,
  );
  fireEvent(getByText('Ver más movimientos'), 'onPress');
  // Then
  expect(props.openPage).toHaveBeenCalledTimes(1);
  expect(props.openPage).toHaveBeenCalledWith('NonInvoicedMovement');
});

/*test('get error from customer data endpoint', () => {
  // Given
  Api016.getCurrentCustomer.mockRejectedValue(
    '500_error_title:500_error_message',
  );

  // When
  const props = {
    entityCode: 1,
    productCode: 3,
    onLoader: jest.fn(),
    loaderCancel: jest.fn(),
    openPage: jest.fn(),
  };

  const {getByText} = render(
    <PrepaidCard
      entityCode={props.entityCode}
      productCode={props.productCode}
      onLoader={props.onLoader}
      loaderCancel={props.loaderCancel}
      openPage={props.openPage}
    />,
  );

  // Then
  waitFor(() => {
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});*/
