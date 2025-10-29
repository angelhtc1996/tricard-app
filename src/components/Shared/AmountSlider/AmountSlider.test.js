import React from 'react';
import {render} from 'utils/test/setup';
import AmountSlider from './AmountSlider';

test('render normal percentage props', () => {
  // Given

  // When
  const {getByTestId} = render(<AmountSlider data={45} />);
  const view = getByTestId('amountSlider');
  //Then
  expect(view.props.style.width).toBe('45%');
});

test('render percentage > 100 props', () => {
  // Given
  const percentage = 150;
  // When
  const {getByTestId} = render(<AmountSlider data={percentage} />);
  const view = getByTestId('amountSlider');
  //Then
  expect(view.props.style.width).toBe('100%');
});

test('render percentage < 0 props', () => {
  // Given
  const percentage = -10;
  // When
  const {getByTestId} = render(<AmountSlider data={percentage} />);
  const view = getByTestId('amountSlider');
  //Then
  expect(view.props.style.width).toBe('0%');
});

test('render without percentage props', () => {
  // Given
  // When
  const {getByTestId} = render(<AmountSlider />);
  const view = getByTestId('amountSlider');
  //Then
  expect(view.props.style.width).toBe(undefined);
});
