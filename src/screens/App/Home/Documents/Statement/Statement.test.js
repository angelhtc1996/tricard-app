import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import Statement from './Statement';

import * as Api008 from 'services/TRICOT/TRICOR008';
// import {setupDocuments} from 'store/modules/customer/customer.actions';
import mockData from 'utils/test/data';

Api008.getCustomerPeriods = jest.fn();

const initialSetup = async () => {
  Api008.getCustomerPeriods.mockResolvedValue(mockData.TRICOR008.periodItems);
  // await store.dispatch(setupDocuments());
};

test('get error from customers periods endpoint', async () => {
  // Given
  Api008.getCustomerPeriods.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByText} = render(<Statement />);
  // Then
  await waitFor(async () => {
    expect(
      getByText('Ha ocurrido un error al cargar el estado de cuenta'),
    ).toBeTruthy();
  });
});

test('render statement documents in list', async () => {
  // Given
  await initialSetup();
  // When
  const {getByTestId} = render(<Statement />);
  const list = getByTestId('listDocuments');
  // Then
  await waitFor(async () => {
    expect(list.props.data.length).toBe(2);
    expect(Api008.getCustomerPeriods).toHaveBeenCalled();
  });
});
