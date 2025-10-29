import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import InvoicedMovement from './InvoicedMovement';

import {setupPeriods} from 'store/modules/customer/customer.actions';

import * as Api008 from 'services/TRICOT/TRICOR008';
import * as Api018 from 'services/TRICOT/TRICOR018';
import mockData from 'utils/test/data';
Api008.getCustomerPeriods = jest.fn();
Api018.getCustomerInvoicedMovements = jest.fn();

test('call periods endpoint', async () => {
  // Given
  Api018.getCustomerInvoicedMovements.mockResolvedValue(
    mockData.TRICOR018.movementDetailItems,
  );
  Api008.getCustomerPeriods.mockResolvedValue(mockData.TRICOR008.periodItems);
  // When
  const {getByTestId} = render(<InvoicedMovement />);
  const list = getByTestId('listMovements');
  // Then
  await waitFor(() => {
    expect(Api008.getCustomerPeriods).toHaveBeenCalled();
    expect(list.props.data.length).toBe(0);
  });
});

test('render non invoiced movements', async () => {
  // Given
  Api018.getCustomerInvoicedMovements.mockResolvedValue(
    mockData.TRICOR018.movementDetailItems,
  );
  await store.dispatch(setupPeriods());
  Api008.getCustomerPeriods.mockResolvedValue(mockData.TRICOR008.periodItems);
  // When
  const {getByTestId} = render(<InvoicedMovement />);
  const list = getByTestId('listMovements');
  // Then
  await waitFor(() => {
    expect(Api018.getCustomerInvoicedMovements).toHaveBeenCalled();
    expect(list.props.data.length).toBe(1);
  });
});
