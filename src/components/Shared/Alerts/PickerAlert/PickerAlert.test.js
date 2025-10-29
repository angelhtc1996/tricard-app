jest.useFakeTimers();
import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import PickerAlert from './PickerAlert';

const setup = props => {
  return render(
    <PickerAlert
      data={props.data}
      cancelText={props.cancelText}
      onCancel={props.onCancel}
      onValue={props.onValue}
    />,
  );
};

it('display title and summary', () => {
  //Given
  const props = {
    data: {
      title: 'Titular',
      summary: 'Resumen',
      values: [],
      show: true,
    },
    cancelText: 'Cerrar',
    onCancel: jest.fn(),
    onValue: jest.fn(),
  };
  //When
  const {getByText} = setup(props);

  //Then
  expect(getByText('Titular')).toBeTruthy();
  expect(getByText('Resumen')).toBeTruthy();
  expect(getByText('Cerrar')).toBeTruthy();
});

it('onValue is called > option tappable', () => {
  //Given
  const props = {
    data: {
      title: 'Titular',
      summary: 'Resumen',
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
      show: true,
    },
    cancelText: 'Cerrar',
    onCancel: jest.fn(),
    onValue: jest.fn(),
  };
  //When
  const component = setup(props);
  const elem = component.getByTestId('item-1');
  fireEvent(elem, 'onPress');

  //Then
  expect(props.onValue).toHaveBeenCalled();
  expect(props.onValue).toHaveBeenCalledTimes(1);
  expect(props.onValue).toHaveBeenCalledWith(1);
});

it('onCancel is called > option tappable', () => {
  //Given
  const props = {
    data: {
      title: 'Titular',
      summary: 'Resumen',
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
      show: true,
    },
    cancelText: 'Cerrar',
    onCancel: jest.fn(),
    onValue: jest.fn(),
  };
  //When
  const component = setup(props);
  const elem = component.getByText('Cerrar');
  fireEvent(elem, 'onPress');

  //Then
  // expect(component.find(FlatList).length).toBe(1);
  // expect(component.UNSAFE_getByType(Pressable).length).toBe(
  //   props.data.values.length,
  // );
  expect(props.onCancel).toHaveBeenCalled();
});
