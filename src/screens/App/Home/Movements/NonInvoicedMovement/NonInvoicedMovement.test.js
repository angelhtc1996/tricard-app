import React from 'react';
import {render, waitFor} from 'utils/test/setup';
import NonInvoicedMovement from './NonInvoicedMovement';

import * as Api019 from 'services/TRICOT/TRICOR019';
Api019.getCustomerNonInvoicedMovements = jest.fn();
import mockData from 'utils/test/data';

test('call non invoiced movements endpoint', async () => {
  // Given
  Api019.getCustomerNonInvoicedMovements.mockResolvedValue(
    mockData.TRICOR019.nonInvoicedMovementItems,
  );
  // When
  const {getByTestId} = render(<NonInvoicedMovement />);
  const list = getByTestId('listMovements');
  // Then
  await waitFor(() => {
    expect(Api019.getCustomerNonInvoicedMovements).toHaveBeenCalledTimes(1);
    expect(list.props.data.length).toBe(3);
  });
});
