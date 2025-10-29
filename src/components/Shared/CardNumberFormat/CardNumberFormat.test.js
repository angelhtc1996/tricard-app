import React from 'react';
import {render} from 'utils/test/setup';
import CardNumberFormat from './CardNumberFormat';

test('render card number (last 4 digits)', () => {
  // Given
  const props = {
    value: '1234567812345678',
    color: 'black',
  };
  // When
  const {getByText} = render(
    <CardNumberFormat value={props.value} color={props.color} />,
  );

  //Then
  expect(getByText('5678')).toBeTruthy();
});

test('render card number (last 4 digits)', () => {
  // Given
  const props = {
    value: '1234',
    color: 'black',
  };
  // When
  const {getByText} = render(
    <CardNumberFormat value={props.value} color={props.color} />,
  );

  //Then
  expect(getByText('1234')).toBeTruthy();
});
