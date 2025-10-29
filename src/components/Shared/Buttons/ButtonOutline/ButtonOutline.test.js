import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import ButtonOutline from './ButtonOutline';

test('render clock button', () => {
  // Given
  const props = {
    text: 'Boton text',
    onPress: jest.fn(),
    variant: 'primary',
  };
  // When
  const {getByText, getByTestId} = render(
    <ButtonOutline
      testID={'btn'}
      text={props.text}
      onPress={props.onPress}
      variant={props.variant}
    />,
  );

  fireEvent(getByTestId('btn'), 'onPress');
  //Then
  expect(getByText('Boton text')).toBeTruthy();
  expect(props.onPress).toHaveBeenCalled();
  expect(props.onPress).toHaveBeenCalledTimes(1);
});
