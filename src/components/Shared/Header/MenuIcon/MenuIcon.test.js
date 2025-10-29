import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import MenuIcon from './MenuIcon';

const mockedNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
  };
});

test('render menu image', () => {
  // Given
  // When
  const {getByTestId} = render(<MenuIcon />);
  const uri = getByTestId('menuImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/menu.webp');
});

test('render menu btn and call', () => {
  // Given
  // When
  const {getByTestId} = render(<MenuIcon />);
  fireEvent(getByTestId('menuBtn'), 'onPress');
  // Then
  expect(mockedNavigate).toBeCalledWith('Menu');
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
});
