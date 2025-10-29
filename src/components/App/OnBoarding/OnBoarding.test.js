import React from 'react';
import OnBoarding from './OnBoarding';
import {fireEvent, render} from 'utils/test/setup';
import * as app from 'store/modules/app';

test('go to second slide expect button next is still appear', () => {
  // Given

  // When
  const {getByText, queryByText} = render(
    <OnBoarding show={true} onCancel={jest.fn()} />,
  );

  const nextBtn = getByText('Siguiente');
  fireEvent(nextBtn, 'onPress');

  // Then
  expect(getByText('Siguiente')).toBeTruthy();
  expect(getByText('Omitir')).toBeTruthy();
  expect(queryByText('Finalizar')).toBeFalsy();
});

test('click cancel button', () => {
  // Given
  app.clearAppFirstLaunch = jest.fn();
  // When
  const {getByText} = render(<OnBoarding />);

  const cancelBtn = getByText('Omitir');
  fireEvent(cancelBtn, 'onPress');

  // Then
  expect(app.clearAppFirstLaunch).toHaveBeenCalled();
});

test('go to second slide expect button next be hidden', () => {
  // Given

  // When
  const {queryByText} = render(<OnBoarding />);

  const nextBtn = queryByText('Siguiente');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');

  // Then
  expect(queryByText('Siguiente')).toBeFalsy();
  expect(queryByText('Omitir')).toBeFalsy();
  expect(queryByText('Finalizar')).toBeTruthy();
});

test('click finish button', () => {
  // Given
  app.clearAppFirstLaunch = jest.fn();
  // When
  const {getByText, queryByText} = render(<OnBoarding />);

  const nextBtn = queryByText('Siguiente');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');
  fireEvent(nextBtn, 'onPress');

  const finishBtn = getByText('Finalizar');
  fireEvent(finishBtn, 'onPress');

  // Then
  expect(app.clearAppFirstLaunch).toHaveBeenCalled();
});
