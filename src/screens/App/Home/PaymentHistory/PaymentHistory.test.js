import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import {setupPayments} from 'store/modules/customer/customer.actions';
import PaymentHistory from './PaymentHistory';
import mockData from 'utils/test/data';

import * as TRICOR011 from 'services/TRICOT/TRICOR011';
TRICOR011.getCustomerPayments = jest.fn();

test('called api tricor011 and populate list', async () => {
  // Given
  TRICOR011.getCustomerPayments.mockResolvedValue(
    mockData.TRICOR011.paymentItems,
  );
  await store.dispatch(setupPayments());
  // When
  const {getByTestId} = render(<PaymentHistory />);
  const list = getByTestId('listPayment');
  //then
  await waitFor(() => {
    expect(TRICOR011.getCustomerPayments).toHaveBeenCalled();
    expect(list.props.data.length).toBe(4);
  });
});

test('filter payments items', async () => {
  // Given
  TRICOR011.getCustomerPayments.mockResolvedValue(
    mockData.TRICOR011.paymentItems,
  );
  await store.dispatch(setupPayments());
  // When
  const {getByTestId, getByPlaceholderText} = render(<PaymentHistory />);
  const list = getByTestId('listPayment');
  const search = getByPlaceholderText('Buscar por monto, fecha o descripción');
  fireEvent(search, 'onChangeText', 'BUIN');
  //then
  await waitFor(() => {
    // expect(TRICOR011.getCustomerPayments).toHaveBeenCalled();
    expect(list.props.data.length).toBe(1);
  });
});
