import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import AddressSelector from './AddressSelector';

test('btn click', () => {
  // Given
  const props = {
    defaultValue: '123',
    onPress: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <AddressSelector
      defaultValue={props.defaultValue}
      onPress={props.onPress}
    />,
  );

  fireEvent(getByTestId('btn'), 'onPress');

  // Then
  expect(props.onPress).toHaveBeenCalledTimes(1);
});
