import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import BpmResult from './BpmResult';
import {setSuperMode} from 'store/modules/withdrawal';

import * as TRICOR063 from 'services/TRICOT/TRICOR063';
import {setupWithdrawalsConfirmation} from 'store/modules/withdrawal/withdrawal.actions';
TRICOR063.withdrawalsConfirmation = jest.fn();

test('super withdrawal approved', async () => {
  // Given
  TRICOR063.withdrawalsConfirmation.mockResolvedValue({
    code: 0,
    description: null,
    parentInstanceId: 123456789,
    statusDepTransaction: 'DEPOSIT_APPROVE_ONLINE',
    statusDescription: '',
    isRetry: false,
  });
  await store.dispatch(setupWithdrawalsConfirmation());
  await store.dispatch(setSuperMode(true));
  // When
  const {getByText} = render(<BpmResult />);
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Tu avance fue realizado de forma satisfactoria. En un plazo máximo de 24 horas se verá reflejado en tu cuenta.',
      ),
    ).toBeTruthy();
  });
});

test('withdrawal approved', async () => {
  // Given
  TRICOR063.withdrawalsConfirmation.mockResolvedValue({
    code: 0,
    description: null,
    parentInstanceId: 123456789,
    statusDepTransaction: 'DEPOSIT_APPROVE_ONLINE',
    statusDescription: '',
    isRetry: false,
  });
  await store.dispatch(setupWithdrawalsConfirmation());
  await store.dispatch(setSuperMode(false));
  // When
  const {getByText} = render(<BpmResult />);
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Tu avance fue realizado de forma satisfactoria. Se verá reflejado en tu cuenta en unos minutos.',
      ),
    ).toBeTruthy();
  });
});

test('super withdrawal not approved', async () => {
  // Given
  TRICOR063.withdrawalsConfirmation.mockResolvedValue({
    code: 0,
    description: null,
    parentInstanceId: 123456789,
    statusDepTransaction: 'REJECTED',
    statusDescription: '',
    isRetry: false,
  });
  await store.dispatch(setupWithdrawalsConfirmation());
  await store.dispatch(setSuperMode(true));
  // When
  const {getByText} = render(<BpmResult />);
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Tu súper avance no ha sido procesado. Por favor inténtalo más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('withdrawal not approved', async () => {
  // Given
  TRICOR063.withdrawalsConfirmation.mockResolvedValue({
    code: 0,
    description: null,
    parentInstanceId: 123456789,
    statusDepTransaction: 'REJECTED',
    statusDescription: '',
    isRetry: false,
  });
  await store.dispatch(setupWithdrawalsConfirmation());
  await store.dispatch(setSuperMode(false));
  // When
  const {getByText} = render(<BpmResult />);
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Tu avance no ha sido procesado. Por favor inténtalo más tarde.',
      ),
    ).toBeTruthy();
  });
});
