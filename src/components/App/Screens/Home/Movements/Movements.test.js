import React from 'react';
import {fireEvent, render} from 'utils/test/setup';

import Movements from './Movements';

test('display info', () => {
  // Given
  const movemementTitle = 'Últimos movimientos';
  const moreTitle = 'Ver más';
  const movements = [
    {description: 'descripcion1', amount: 5000, type: 'Debito'},
    {description: 'agencia Tricot', amount: 6000, type: 'Credito'},
    {description: 'agencia Tricot alameda', amount: 10000},
  ];
  const openPage = jest.fn();

  // When
  const {getByText, getByTestId} = render(
    <Movements
      movementTitle={movemementTitle}
      movements={movements}
      moreTitle={moreTitle}
      openPage={openPage}
    />,
  );
  fireEvent(getByTestId('btn'), 'onPress');

  // Then
  expect(getByText('Últimos movimientos')).toBeTruthy();
  expect(getByText('Ver más')).toBeTruthy();

  expect(getByText('descripcion1')).toBeTruthy();
  expect(getByText('$5.000')).toBeTruthy();

  expect(getByText('agencia Tricot')).toBeTruthy();
  expect(getByText('$6.000')).toBeTruthy();

  expect(getByText('agencia Tricot alameda')).toBeTruthy();
  expect(getByText('$10.000')).toBeTruthy();

  expect(openPage).toHaveBeenCalledTimes(1);
});
