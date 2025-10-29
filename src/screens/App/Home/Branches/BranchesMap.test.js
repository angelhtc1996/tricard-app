import React from 'react';
import {render, waitFor, fireEvent, store} from 'utils/test/setup';
import BranchesMap from './BranchesMap';

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {
        branch: {
          name: 'Santiago Centro',
          address: 'Teatinos 160',
          days: 'Lunes a Domingo',
          schedule: '10:00 - 19:30',
          latLng: '-23.647777226383873,-70.3971383316839',
        },
      },
    }),
  };
});

jest.mock('components/Shared/MapScreen/MapScreen', () => () => {
  return <mockMapScreen />;
});

test('display branch info', () => {
  //Given

  //When
  const {getByText} = render(<BranchesMap />);
  expect(getByText('Santiago Centro')).toBeTruthy();
  expect(getByText('Teatinos 160')).toBeTruthy();
  expect(getByText('Lunes a Domingo')).toBeTruthy();
  expect(getByText('10:00 - 19:30')).toBeTruthy();
});
