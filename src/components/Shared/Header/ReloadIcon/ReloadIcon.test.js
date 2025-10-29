import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import ReloadIcon from './ReloadIcon';

test('render reload image', () => {
  // Given
  const props = {
    onPress: jest.fn(),
  };
  // When
  const {getByTestId} = render(<ReloadIcon onPress={props.onPress} />);
  const uri = getByTestId('reloadImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/reload.webp');
});

test('render reload btn and call', () => {
  // Given
  const props = {
    onPress: jest.fn(),
  };
  // When
  const {getByTestId} = render(<ReloadIcon onPress={props.onPress} />);
  fireEvent(getByTestId('reloadBtn'), 'onPress');

  // Then
  expect(props.onPress).toHaveBeenCalled();
  expect(props.onPress).toHaveBeenCalledTimes(1);
});
