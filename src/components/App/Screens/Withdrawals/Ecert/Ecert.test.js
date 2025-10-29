import React from 'react';
import {fireEvent, render, store} from 'utils/test/setup';
import Ecert from './Ecert';

import * as api001 from 'services/TRICOT/TRICOR001';
import * as api016 from 'services/TRICOT/TRICOR016';
import * as api024 from 'services/TRICOT/TRICOR024';
import * as api061 from 'services/TRICOT/TRICOR061';
import * as api062 from 'services/TRICOT/TRICOR062';

import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';
import {
  setupPaymentMethods,
  setupWithdrawalBeginning,
  setupWithdrawalsSimulation,
} from 'store/modules/withdrawal/withdrawal.actions';
import {setwithdrawalData} from 'store/modules/withdrawal';

api001.signInWithCredentials = jest.fn();
api016.getCurrentCustomer = jest.fn();
api024.getPaymentMethods = jest.fn();
api061.withdrawalBeginning = jest.fn();
api062.withdrawalsSimulation = jest.fn();

jest.mock('moment', () => {
  return () => jest.requireActual('moment')('2022-08-30T12:00:00.000Z');
});
const initialSetup = async () => {
  api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  await store.dispatch(setupUserAuth());
  api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  await store.dispatch(setupWithdrawalBeginning());

  api024.getPaymentMethods.mockResolvedValue([
    {
      value: 1,
      label: 'Cheque',
    },
    {
      value: 2,
      label: 'Abono en cuenta',
    },
  ]);
  await store.dispatch(setupPaymentMethods());

  api062.withdrawalsSimulation.mockResolvedValue(mockData.TRICOR062);
  await store.dispatch(setupWithdrawalsSimulation());

  await store.dispatch(
    setwithdrawalData({
      plan: {
        id: '56788',
        quotaAmount: 50000,
        dueDate: '2022-09-05',
        total: 200000,
      },
      bankInformation: {email: 'test@test.com'},
    }),
  );
};

test('render', async () => {
  // Given
  await initialSetup();
  const props = {
    accountNumber: '123456',
    accountTypeId: '13',
    bankId: '15',
    onClose: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <Ecert
      accountNumber={props.accountNumber}
      accountTypeId={props.accountTypeId}
      bankId={props.bankId}
      onClose={props.onClose}
    />,
  );
  const webview = getByTestId('webview');
  // Then
  expect(webview.props.source.html).toEqual(
    expect.stringContaining(
      '<input name="process_id" style="display: none" value=\'4d4c17f9-0671-4d0d-bbb9-3ac6c0a1abd9\'>',
    ),
  );
  expect(webview.props.source.html).toEqual(
    expect.stringContaining(
      '<input name="secondaryData" style="display: none" value={"identificationNumber":"66271196","recordId":"56788","amount":500000,"payeeName":"MARCELA","paymentTypeId":1,"bankId":"15","accountTypeId":"13","accountNumber":"123456","quotaAmount":50000,"quotas":4,"date":"2022-08-30","firstPaymentDate":"2022-09-05","totalCost":200000,"processId":"4d4c17f9-0671-4d0d-bbb9-3ac6c0a1abd9","email":"test@test.com"} />',
    ),
  );
});

test('onNavigationStateChange', async () => {
  // Given
  await initialSetup();
  const props = {
    accountNumber: '123456',
    accountTypeId: '13',
    bankId: '15',
    onClose: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <Ecert
      accountNumber={props.accountNumber}
      accountTypeId={props.accountTypeId}
      bankId={props.bankId}
      onClose={props.onClose}
    />,
  );
  const webview = getByTestId('webview');
  fireEvent(webview, 'onNavigationStateChange', {
    url: 'https://tricot.cl/admin/super-avance/',
  });

  // Then
  expect(props.onClose).toHaveBeenCalledTimes(1);
});

test('onLoad', async () => {
  // Given
  await initialSetup();
  const props = {
    accountNumber: '123456',
    accountTypeId: '13',
    bankId: '15',
    onClose: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <Ecert
      accountNumber={props.accountNumber}
      accountTypeId={props.accountTypeId}
      bankId={props.bankId}
      onClose={props.onClose}
    />,
  );
  const webview = getByTestId('webview');
  fireEvent(webview, 'onLoad');
  fireEvent(webview, 'onLoadStart');

  // Then
  // expect(props.onClose).toHaveBeenCalledTimes(1);
});
