import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import HeaderTitle from './HeaderTitle';

test('render reload image', () => {
  // Given

  // When
  const {getByText} = render(<HeaderTitle title={'Titulo'} />);

  // Then
  expect(getByText('Titulo')).toBeTruthy();
});
