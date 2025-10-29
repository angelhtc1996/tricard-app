import React from 'react';
import {render} from 'utils/test/setup';

import TabLabel from './TabLabel';

test('display label text', () => {
  // Given
  const props = {
    label: 'Titulo',
    color: '#000',
  };

  // When
  const {getByText} = render(
    <TabLabel label={props.label} color={props.color} />,
  );
  expect(getByText('Titulo')).toBeTruthy();
});
