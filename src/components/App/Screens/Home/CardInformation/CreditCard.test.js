import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import CreditCard from './CreditCard';

import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api019 from 'services/TRICOT/TRICOR019';
Api019.getCustomerNonInvoicedMovements = jest.fn();
Api016.getCurrentCustomer = jest.fn();
Api001.signInWithCredentials = jest.fn();

import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';

test('render credit card options', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api019.getCustomerNonInvoicedMovements.mockResolvedValue(mockData.TRICOR019);
  await store.dispatch(setupUserAuth());
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(
    <CreditCard
      entityCode={1}
      productCode={1}
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
      openPage={jest.fn()}
    />,
  );
  // Then
  await waitFor(() => {
    expect(getByText('Pedir Avance')).toBeTruthy();
    expect(getByText('Pagar')).toBeTruthy();
    expect(Api019.getCustomerNonInvoicedMovements).toHaveBeenCalledTimes(0);
  });
});

test('open withdrawal option', () => {
  // Given
  const props = {
    entityCode: 1,
    productCode: 3,
    onLoader: jest.fn(),
    loaderCancel: jest.fn(),
    openPage: jest.fn(),
  };

  //When
  const {getByText} = render(
    <CreditCard
      entityCode={props.entityCode}
      productCode={props.productCode}
      onLoader={props.onLoader}
      loaderCancel={props.loaderCancel}
      openPage={props.openPage}
    />,
  );
  fireEvent(getByText('Pedir Avance'), 'onPress');

  waitFor(() => {
    expect(props.openPage).toHaveBeenCalledTimes(1);
    expect(props.openPage).toHaveBeenCalledWith('Withdrawals');
  });
});

test('open pay card option', () => {
  // Given
  const props = {
    entityCode: 1,
    productCode: 3,
    onLoader: jest.fn(),
    loaderCancel: jest.fn(),
    openPage: jest.fn(),
  };

  //When
  const {getByText} = render(
    <CreditCard
      entityCode={props.entityCode}
      productCode={props.productCode}
      onLoader={props.onLoader}
      loaderCancel={props.loaderCancel}
      openPage={props.openPage}
    />,
  );
  fireEvent(getByText('Pagar'), 'onPress');

  waitFor(() => {
    expect(props.openPage).toHaveBeenCalledTimes(1);
    expect(props.openPage).toHaveBeenCalledWith('CardPay');
  });
});
