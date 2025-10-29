jest.useFakeTimers();
import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import Dropdown from './Dropdown';

const setup = props => {
  return render(
    <Dropdown
      title={props.title}
      summary={props.summary}
      defaultIndexValue={props.defaultIndexValue}
      values={props.values}
      onSelected={jest.fn}
      testID={'pressable'}
    />,
  );
};

const mockPickerAlert = jest.fn();

jest.mock('components/Shared/Alerts/PickerAlert/PickerAlert', () => props => {
  mockPickerAlert(props);
  return <mock-pickerAlert />;
});

test('dowpdown with default value', () => {
  // Given
  const props = {
    defaultIndexValue: 1,
    values: [
      {
        value: 1,
        label: 'option 1',
      },
      {
        value: 2,
        label: 'option 2',
      },
    ],
  };

  // When
  const {getByText} = setup(props);

  // Then
  expect(getByText('option 1')).toBeTruthy();
});

test('dowpdown without default value', () => {
  // Given
  const props = {
    defaultIndexValue: null,
    values: [
      {
        value: 1,
        label: 'option 1',
      },
    ],
  };

  // When
  const {getByText, queryByText} = setup(props);

  // Then
  expect(queryByText('option 1')).toBeFalsy();
  expect(getByText('')).toBeTruthy();
});

test('not click on selector', () => {
  // Given
  const props = {
    defaultIndexValue: null,
    values: [],
    title: 'Titulo',
    summary: 'Resumen',
  };

  // When
  setup(props);

  // Then
  expect(mockPickerAlert).toHaveBeenCalledTimes(0);
});

test('click on selector', () => {
  // Given
  const props = {
    defaultIndexValue: null,
    values: [
      {
        value: 1,
        label: 'option 1',
      },
    ],
    title: 'Titulo',
    summary: 'Resumen',
  };

  // When
  const {getByTestId, debug} = setup(props);
  const elem = getByTestId('pressable');
  fireEvent(elem, 'onPress');
  debug();

  // Then
  expect(mockPickerAlert).toHaveBeenCalledTimes(1);
  expect(mockPickerAlert).toHaveBeenCalledWith(
    expect.objectContaining({
      data: {
        title: 'Titulo',
        summary: 'Resumen',
        values: props.values,
        show: true,
      },
    }),
  );
});
