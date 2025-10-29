import React from 'react';
import {render} from 'utils/test/setup';
import TabIcon from './TabIcon';

import HomeIcon from 'assets/images/menu_home.webp';
test('display icon props', () => {
  // Given
  // When
  const {getByTestId} = render(<TabIcon icon={HomeIcon} />);
  const icon = getByTestId('icon');
  // Then
  expect(icon.props.source.testUri).toContain('assets/images/menu_home.webp');
});
