import React from 'react';
import {render} from 'utils/test/setup';
import Splash from './Splash';

jest.mock('jail-monkey', () => {
  return {
    isDebuggedMode: () => false,
    isJailBroken: () => false,
  };
});

test('render splash', () => {
  // Given

  // When
  const {getByTestId} = render(<Splash />);
  const logo = getByTestId('logo');

  // Then
  expect(logo.props.source.testUri).toContain(
    'assets/images/tricot-visa-512.webp',
  );
});
