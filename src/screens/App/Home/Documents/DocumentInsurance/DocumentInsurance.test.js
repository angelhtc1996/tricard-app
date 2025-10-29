import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import DocumentInsurance from './DocumentInsurance';

import * as Api009 from 'services/TRICOT/TRICOR009';
// import {setupDocuments} from 'store/modules/customer/customer.actions';
import mockData from 'utils/test/data';

Api009.getCustomerDocuments = jest.fn();

const initialSetup = async () => {
  Api009.getCustomerDocuments.mockResolvedValue(
    mockData.TRICOR009.documentItems,
  );
  // await store.dispatch(setupDocuments());
};

test('get error from customer documents endpoint', async () => {
  // Given
  Api009.getCustomerDocuments.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByText} = render(<DocumentInsurance />);
  // Then
  await waitFor(async () => {
    expect(
      getByText('Ha ocurrido un error al cargar los documentos de seguros.'),
    ).toBeTruthy();
  });
});

test('render insurances documents in list', async () => {
  // Given
  await initialSetup();
  // When
  const {getByTestId} = render(<DocumentInsurance />);
  const list = getByTestId('listDocuments');
  // Then
  await waitFor(async () => {
    expect(list.props.data.length).toBe(1);
    expect([
      'PRSEGOV',
      'RECHSDV',
      'SEGBCF',
      'SEGOHF',
      'RECS',
      'ANEV',
    ]).toContain(list.props.data[0].type);
    expect(Api009.getCustomerDocuments).toHaveBeenCalledTimes(1);
  });
});
