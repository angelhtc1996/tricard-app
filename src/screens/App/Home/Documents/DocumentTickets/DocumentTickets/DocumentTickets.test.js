import React from 'react';
import {fireEvent, render, store, waitFor} from 'utils/test/setup';
import DocumentTickets from './DocumentTickets';

import * as Api058 from 'services/TRICOT/TRICOR058';
// import {setupDocuments} from 'store/modules/customer/customer.actions';
import mockData from 'utils/test/data';

Api058.getDocuments = jest.fn();

const initialSetup = async () => {
  Api058.getDocuments.mockResolvedValue(mockData.TRICOR058.documents);
  // await store.dispatch(setupDocuments());
};

test('get error service TRICOR058', async () => {
  // Given
  Api058.getDocuments.mockRejectedValue('Error');
  // When
  const {getByText} = render(<DocumentTickets />);
  // Then
  await waitFor(async () => {
    expect(
      getByText('Ha ocurrido un error al cargar los documentos de boletas.'),
    ).toBeTruthy();
  });
});

test('render DocumentTickets documents in list', async () => {
  // Given
  await initialSetup();
  // When
  const {getByTestId} = render(<DocumentTickets />);
  const list = getByTestId('listDocuments');
  // Then
  await waitFor(async () => {
    expect(list.props.data.length).toBe(1);
    expect(Api058.getDocuments).toHaveBeenCalledTimes(1);
  });
});

test('filter documents in list', async () => {
  // Given
  await initialSetup();
  // When
  const {getByPlaceholderText, getByTestId} = render(<DocumentTickets />);
  const search = getByPlaceholderText('Buscar por folio, fecha o monto');
  const list = getByTestId('listDocuments');
  fireEvent(search, 'onResult', [{folio: 1234}, {folio: 12355}]);
  // Then
  await waitFor(async () => {
    expect(list.props.data.length).toBe(2);
  });
});
