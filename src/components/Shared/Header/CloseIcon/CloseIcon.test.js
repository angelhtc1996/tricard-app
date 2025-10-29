import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import CloseIcon from './CloseIcon';

const mockedNavigate = jest.fn();
const mockedBackNavigate = jest.fn();
const mockedResetNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      goBack: mockedBackNavigate,
      reset: mockedResetNavigate,
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {},
    }),
  };
});

test('render close icon image', () => {
  // Given
  // When
  const {getByTestId} = render(<CloseIcon />);
  const uri = getByTestId('closeImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/close.webp');
});

test('go to props page', () => {
  // Given
  const props = {
    page: 'Page',
  };
  // When
  const {getByTestId} = render(<CloseIcon page={props.page} />);
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('Page');
});

test('go back', () => {
  // Given

  // When
  const {getByTestId} = render(<CloseIcon />);
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  // Then
  expect(mockedBackNavigate).toHaveBeenCalledTimes(1);
});

test('reset', () => {
  // Given

  // When
  const {getByTestId} = render(<CloseIcon reset={true} />);
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  // Then
  expect(mockedResetNavigate).toHaveBeenCalledTimes(1);
});
