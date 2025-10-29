import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import ModalGeneralInfo from './ModalGeneralInfo';
import {Text} from 'react-native';

test('render and click ok btn', () => {
  // Given
  const props = {
    show: true,
    title: 'Titulo',
    description: <Text>Descripcion</Text>,
    onCancel: jest.fn(),
  };

  // When
  const {getByTestId, getByText, debug} = render(
    <ModalGeneralInfo
      show={props.show}
      title={props.title}
      description={props.description}
      onCancel={props.onCancel}
    />,
  );
  debug();
  const btn = getByTestId('cancelBtn');

  fireEvent(btn, 'onPress');

  expect(getByText('Titulo')).toBeTruthy();
  expect(getByText('Descripcion')).toBeTruthy();

  expect(props.onCancel).toHaveBeenCalledTimes(1);
});
