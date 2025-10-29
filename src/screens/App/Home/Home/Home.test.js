import React from 'react';
import {render} from 'utils/test/setup';
import * as withdrawal from 'store/modules/withdrawal';
import Home from './Home';

withdrawal.resetWithdrawalState = jest.fn();

const mockHomeBanner = jest.fn();
jest.mock('components/App/Screens/Home/HomeBanners/HomeBanners', () => () => {
  mockHomeBanner();
  return <mockHomeBanner />;
});

const mockProducts = jest.fn();
jest.mock(
  'components/App/Screens/Home/HomeBanners/HomeBanners',
  () => props => {
    mockProducts(props);
    return <mockProducts />;
  },
);

test('render home', async () => {
  // Given

  // When
  render(<Home />);
  // Then
  expect(withdrawal.resetWithdrawalState).toHaveBeenCalledTimes(1);
});
