import React from 'react';
import {fireEvent, render} from 'utils/test/setup';

import PaymentRenegotiation from './PaymentRenegotiation';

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
        method: 'webpay',
        token: 'token1234',
      },
    }),
  };
});

test('render html on webview and call renegotiation last step', () => {
  // Given

  // When
  const {getByTestId} = render(<PaymentRenegotiation />);
  const webview = getByTestId('webview');
  fireEvent(webview, 'onNavigationStateChange', {url: '/context'});
  // Then
  expect(webview.props.source.html).toBe(
    `<html><head></head><body></body></html>`,
  );

  expect(mockedNavigate).toHaveBeenCalledWith('RenegotiationStep3', {
    gateway: {name: 'WEBPAY', paymentTransactionId: 'token1234'},
  });
});
