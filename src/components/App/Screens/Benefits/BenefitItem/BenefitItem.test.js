import React from 'react';
import {fireEvent, render} from 'utils/test/setup';

import BenefitItem from './BenefitItem';

test('render data', () => {
  // Given
  const title = 'Titulo';
  const summary = 'Resumen';
  const thumbnail = 'Imagen';
  // When
  const {getByText} = render(
    <BenefitItem
      title={title}
      summary={summary}
      thumnail={thumbnail}
      onPress={jest.fn()}
    />,
  );
  // Then
  expect(getByText('Titulo')).toBeTruthy();
  expect(getByText('Resumen')).toBeTruthy();
  expect(getByText('Conocer beneficio')).toBeTruthy();
});

test('click on pressable button', () => {
  // Given
  const title = 'Titulo';
  const summary = 'Resumen';
  const thumbnail = 'Imagen';
  const onPressFunction = jest.fn();
  // When
  const {getByTestId} = render(
    <BenefitItem
      title={title}
      summary={summary}
      thumnail={thumbnail}
      onPress={onPressFunction}
    />,
  );
  const btn = getByTestId('pressableBtn');
  fireEvent(btn, 'onPress');

  // Then
  expect(onPressFunction).toHaveBeenCalledTimes(1);
});
