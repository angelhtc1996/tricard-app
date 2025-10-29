import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import HeaderLogo from './HeaderLogo';

test('render header logo image', () => {
  // Given
  // When
  const {getByTestId} = render(<HeaderLogo />);
  const uri = getByTestId('headerLogo').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/tricot-visa-512.webp');
});
