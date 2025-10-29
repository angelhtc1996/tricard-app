import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import ButtonInfo from './ButtonInfo';

test('render button info with label', () => {
  // Given
  const props = {
    showLabel: true,
    onPress: jest.fn(),
  };
  // When
  const {getByText, getByTestId} = render(
    <ButtonInfo showLabel={props.showLabel} onPress={props.onPress} />,
  );
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  //Then
  expect(getByText('Ver más información')).toBeTruthy();
  expect(props.onPress).toHaveBeenCalled();
  expect(props.onPress).toHaveBeenCalledTimes(1);
});

test('render button info without label', () => {
  // Given
  const props = {
    showLabel: false,
    onPress: jest.fn(),
  };
  // When
  const {queryByText} = render(
    <ButtonInfo showLabel={props.showLabel} onPress={props.onPress} />,
  );

  //Then
  expect(queryByText('Ver más información')).toBe(null);
});
