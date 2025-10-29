import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import {openUrlAction} from 'utils/utils/openUrlAction';
import PaymentModalDetail from './PaymentModalDetail';

// const mockFunction = jest.fn();

jest.mock('utils/utils/openUrlAction', () => {
  return {
    openUrlAction: jest.fn(),
  };
});

test('click close btn', () => {
  // Given
  const props = {
    show: true,
    data: {
      index: 1,
    },
    onCancel: jest.fn(),
  };

  // When
  const {getByTestId} = render(
    <PaymentModalDetail
      show={props.show}
      data={props.data}
      onCancel={props.onCancel}
    />,
  );
  fireEvent(getByTestId('btn'), 'onPress');
  // Then
  expect(props.onCancel).toHaveBeenCalledTimes(1);
});

test('click phone btn', () => {
  // Given
  const props = {
    show: true,
    data: {
      index: 1,
    },
    onCancel: jest.fn(),
  };

  // When
  const {getByTestId} = render(
    <PaymentModalDetail
      show={props.show}
      data={props.data}
      onCancel={props.onCancel}
    />,
  );
  fireEvent(getByTestId('callPhone'), 'onPress');
  // Then
  expect(openUrlAction).toHaveBeenCalledTimes(1);
  expect(openUrlAction).toHaveBeenCalledWith('phone', '600 450 5500');
});
