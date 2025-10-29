import React from 'react';
import {render} from 'utils/test/setup';

import PaymentWebview from './PaymentWebview';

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
      params: {
        html: `<html><head></head><body></body></html>`,
      },
    }),
  };
});

test('render html', () => {
  // Given

  // When
  const {getByTestId} = render(<PaymentWebview />);
  const webview = getByTestId('webview');

  // Then
  expect(webview.props.source.html).toBe(
    '<html><head></head><body></body></html>',
  );
});
