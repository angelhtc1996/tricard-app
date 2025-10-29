import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import BackIcon from './BackIcon';

test('render back icon image', () => {
  // Given
  // When
  const {getByTestId} = render(<BackIcon />);
  const uri = getByTestId('backImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/arrow-left.webp');
});
