import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import DocumentContracts from './DocumentContracts';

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
  const {getByText} = render(<DocumentContracts />);
  // Then
  await waitFor(async () => {
    expect(
      getByText('Ha ocurrido un error al cargar los documentos de contratos.'),
    ).toBeTruthy();
  });
});

test('render contracts documents in list', async () => {
  // Given
  await initialSetup();
  // When
  const {getByTestId} = render(<DocumentContracts />);
  const list = getByTestId('listDocuments');
  // Then
  await waitFor(async () => {
    expect(list.props.data.length).toBe(1);
    expect([
      'CONT',
      'HRC',
      'HRCV',
      'HRCVI',
      'CONTVI',
      'ACES3',
      'SEGDF3',
    ]).toContain(list.props.data[0].type);
    expect(Api009.getCustomerDocuments).toHaveBeenCalledTimes(1);
  });
});
