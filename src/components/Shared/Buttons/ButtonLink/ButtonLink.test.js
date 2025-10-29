import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import ButtonLink from './ButtonLink';

test('render button link', () => {
  // Given
  const props = {
    text: 'Boton text',
    onPress: jest.fn(),
    variant: 'primary',
  };
  // When
  const {getByText, getByTestId} = render(
    <ButtonLink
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
