import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import FormInput from './FormInput';

const onChangeTextMock = jest.fn();

const setup = type => {
  const utils = render(
    <FormInput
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

test('enter text', () => {
  const {input} = setup('text');
  fireEvent(input, 'onChange', {nativeEvent: {text: '162418ab'}});
  expect(input.props.value).toBe('162418ab');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('162418ab');
});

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

test('formatting money only numbers', () => {
  const {input} = setup('currency');
  fireEvent(input, 'onChange', {nativeEvent: {text: '123456'}});
  expect(input.props.value).toBe('123456');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('$123.456');
});

test('formatting money blank space', () => {
  const {input} = setup('currency');
  fireEvent(input, 'onChange', {nativeEvent: {text: ' '}});
  expect(input.props.value).toBe('');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('');
});

test('formatting number account with letters / special characters', () => {
  const {input} = setup('account');
  fireEvent(input, 'onChange', {nativeEvent: {text: '15367bg56-s78'}});
  expect(input.props.value).toBe('153675678');

  fireEvent(input, 'onEndEditing', {});
  expect(input.props.value).toBe('153675678');
});
