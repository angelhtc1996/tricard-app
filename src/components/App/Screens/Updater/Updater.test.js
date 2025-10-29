import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import Updater from './Updater';

import * as openUrl from 'utils/utils/openUrlAction';
openUrl.openUrlAction = jest.fn();

test('display info to update app', () => {
  // Given
  const props = {
    url: 'tricardapp.com',
  };
  // When
  const {getByText} = render(<Updater url={props.url} />);
  const btn = getByText('Actualizar');
  fireEvent(btn, 'onPress');
  // Then
  expect(getByText('Actualización requerida')).toBeTruthy();
  expect(openUrl.openUrlAction).toHaveBeenCalledTimes(1);
  expect(openUrl.openUrlAction).toHaveBeenCalledWith('web', 'tricardapp.com');
});
