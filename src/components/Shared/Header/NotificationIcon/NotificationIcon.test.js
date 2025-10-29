import React from 'react';
import {render, fireEvent} from 'utils/test/setup';
import NotificationIcon from './NotificationIcon';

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
    useRoute: () => ({
      params: {},
    }),
  };
});

test('render close icon image', () => {
  // Given
  // When
  const {getByTestId} = render(<NotificationIcon />);
  const uri = getByTestId('notificationImg').props.source.testUri;

  // Then
  expect(uri).toContain('assets/images/notifications.webp');
});

test('render close icon image', () => {
  // Given
  // When
  const {getByTestId} = render(<NotificationIcon />);
  const btn = getByTestId('btn');
  fireEvent(btn, 'onPress');

  // Then
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('Notifications');
});
