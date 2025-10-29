import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import FormInputBlur from './FormInputBlur';

const onChangeTextMock = jest.fn();

const setup = type => {
  const utils = render(
    <FormInputBlur
      type={type}
      holderMode={true}
      placeholder={type}
      onChange={onChangeTextMock}
      onEndEditing={onChangeTextMock}
    />,
  );
  const input = utils.getByPlaceholderText(type);
  return {
    input,
    ...utils,
  };
};

test('formatting rut with characters different k-K', () => {
  const {input} = setup('rut');
  fireEvent(input, 'onChange', {nativeEvent: {text: '162418ab'}});
  expect(input.props.value).toBe('162418');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('16241-8');
});

test('formatting rut only numbers', () => {
  const {input} = setup('rut');
  fireEvent(input, 'onChange', {nativeEvent: {text: '162418335'}});
  expect(input.props.value).toBe('162418335');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('16241833-5');
});

test('formatting rut with kK', () => {
  const {input} = setup('rut');
  fireEvent(input, 'onChange', {nativeEvent: {text: '16241833k'}});
  expect(input.props.value).toBe('16241833k');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('16241833-k');

  fireEvent(input, 'onChange', {nativeEvent: {text: '16241833K'}});
  expect(input.props.value).toBe('16241833K');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('16241833-K');
});
