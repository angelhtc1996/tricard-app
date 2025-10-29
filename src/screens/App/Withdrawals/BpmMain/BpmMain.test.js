import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import BpmMain from './BpmMain';
import {setupSuperFeseability} from 'store/modules/withdrawal/withdrawal.actions';
import * as Api064 from 'services/TRICOT/TRICOR064';
Api064.getFeasibility = jest.fn();

test('display both options', async () => {
  // Given
  Api064.getFeasibility.mockResolvedValue(true);
  await store.dispatch(setupSuperFeseability());
  // When
  const {getByText} = render(<BpmMain />);
  // Then
  await waitFor(() => {
    expect(getByText('Avance en efectivo')).toBeTruthy();
    expect(getByText('Súper avance')).toBeTruthy();
  });
});

test('display only withdrawal option', async () => {
  // Given
  Api064.getFeasibility.mockResolvedValue(false);
  await store.dispatch(setupSuperFeseability());
  // When
  const {getByText, queryByText} = render(<BpmMain />);
  // Then
  await waitFor(() => {
    expect(getByText('Avance en efectivo')).toBeTruthy();
    expect(queryByText('Súper avance')).toBe(null);
  });
});
