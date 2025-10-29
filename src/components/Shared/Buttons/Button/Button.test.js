import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import Button from './Button';

test('render clock button', () => {
  // Given
  const props = {
    text: 'Boton text',
    onPress: jest.fn(),
    variant: 'primary',
    state: false,
    testID: 'btn',
  };
  // When
  const {getByText, getByTestId} = render(
    <Button
      text={props.text}
      testID={props.testID}
      variant={props.variant}
      onPress={props.onPress}
      state={props.state}
    />,
  );
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  //Then
  expect(getByText('Boton text')).toBeTruthy();
  expect(props.onPress).toHaveBeenCalled();
  expect(props.onPress).toHaveBeenCalledTimes(1);
});
