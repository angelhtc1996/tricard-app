import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import ScrollIcon from './ScrollIcon';

test('render scroll image', () => {
  // Given
  const props = {
    onPress: jest.fn(),
  };
  // When
  const {getByTestId} = render(<ScrollIcon onPress={props.onPress} />);
  const uri = getByTestId('scrollImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/arrow-up.webp');
});

test('render scroll btn and call', () => {
  // Given
  const props = {
    onPress: jest.fn(),
  };
  // When
  const {getByTestId} = render(<ScrollIcon onPress={props.onPress} />);
  fireEvent(getByTestId('scrollBtn'), 'onPress');

  // Then
  expect(props.onPress).toHaveBeenCalled();
  expect(props.onPress).toHaveBeenCalledTimes(1);
});
