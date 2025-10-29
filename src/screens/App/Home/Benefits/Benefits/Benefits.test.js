import React from 'react';
import {render, store, waitFor, fireEvent} from 'utils/test/setup';
import Benefits from './Benefits';

import {setupBenefits} from 'store/modules/benefits/benefits.actions';
import * as ApiBenefits from 'services/WP/getBenefits';
import mockData from 'utils/test/data';
ApiBenefits.getBenefits = jest.fn();

test('render complete list', async () => {
  // Given
  ApiBenefits.getBenefits.mockResolvedValue(mockData.benefits);
  await store.dispatch(setupBenefits());

  // When
  const {getByTestId} = render(<Benefits />);
  const listBenefits = getByTestId('listBenefits');

  // Then
  await waitFor(() => {
    expect(listBenefits.props.data.length).toBe(10);
  });
});

test('filter list by delivery category', async () => {
  // Given
  ApiBenefits.getBenefits.mockResolvedValue(mockData.benefits);
  await store.dispatch(setupBenefits());

  // When
  const {getByTestId} = render(<Benefits />);
  const listBenefits = getByTestId('listBenefits');
  const categoriesSelector = getByTestId('categories');

  fireEvent(categoriesSelector, 'onPress');
  // Select delivery category
  fireEvent(getByTestId('item-1'), 'onPress');

  // Then
  await waitFor(() => {
    expect(listBenefits.props.data.length).toBe(7);
  });
});

test('filter list by health category', async () => {
  // Given
  ApiBenefits.getBenefits.mockResolvedValue(mockData.benefits);
  await store.dispatch(setupBenefits());

  // When
  const {getByTestId} = render(<Benefits />);
  const listBenefits = getByTestId('listBenefits');
  const categoriesSelector = getByTestId('categories');

  fireEvent(categoriesSelector, 'onPress');
  // Select delivery category
  fireEvent(getByTestId('item-3'), 'onPress');

  // Then
  await waitFor(() => {
    expect(listBenefits.props.data.length).toBe(2);
  });
});
