import React from 'react';
import {setProduct} from 'store/modules/customer';
import {render, store, waitFor} from 'utils/test/setup';

import DocumentMenu from './DocumentMenu';

test('display options with credit card', async () => {
  // Given
  await store.dispatch(setProduct({entityCode: 1, productCode: 1}));

  // When
  const {getByText, queryByText} = render(<DocumentMenu />);

  // Then
  expect(getByText('Boletas')).toBeTruthy();
  expect(getByText('Contratos')).toBeTruthy();
  expect(getByText('Estados de cuenta')).toBeTruthy();
  expect(queryByText('Cartolas')).toBe(null);
  expect(getByText('Seguros')).toBeTruthy();
});

test('display options with prepaid card', async () => {
  // Given
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));

  // When
  const {getByText, queryByText} = render(<DocumentMenu />);

  // Then
  expect(getByText('Boletas')).toBeTruthy();
  expect(getByText('Contratos')).toBeTruthy();
  expect(queryByText('Estados de cuenta')).toBe(null);
  expect(getByText('Cartolas')).toBeTruthy();
  expect(getByText('Seguros')).toBeTruthy();
});
