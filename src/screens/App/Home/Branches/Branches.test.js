import React from 'react';
import {render, waitFor, fireEvent, store} from 'utils/test/setup';
import Branches from './Branches';
import mockData from 'utils/test/data';

import * as apiBranches from 'services/WP/getBranches';
import * as apiRegions from 'services/WP/getRegions';

apiBranches.getBranches = jest.fn();
apiRegions.getRegions = jest.fn();

const mockedNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      goBack: jest.fn(),
      reset: jest.fn(),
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

test('get list without branches and regions', async () => {
  //Given
  apiBranches.getBranches.mockResolvedValue([]);
  apiRegions.getRegions.mockResolvedValue([]);

  // When
  const {getByTestId} = render(<Branches />);
  const elem = getByTestId('listBranches');

  // Then
  await waitFor(() => {
    expect(apiBranches.getBranches).toHaveBeenCalledTimes(1);
    expect(apiRegions.getRegions).toHaveBeenCalledTimes(1);
    expect(store.getState().branches.branches.length).toBe(0);
    expect(store.getState().branches.regions.length).toBe(0);
  });
});

test('get list with branches and regions', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When

  const {getByTestId} = render(<Branches />);
  const elem = getByTestId('listBranches');

  // Then
  await waitFor(() => {
    expect(apiBranches.getBranches).toHaveBeenCalledTimes(1);
    expect(apiRegions.getRegions).toHaveBeenCalledTimes(1);
    expect(store.getState().branches.branches.length).toBe(
      mockData.branches.length,
    );
    expect(store.getState().branches.regions.length).toBe(
      mockData.regions.length,
    );
  });
});

test('filter list by search input', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When
  const {getByPlaceholderText, getByTestId} = render(<Branches />);
  const searchInput = getByPlaceholderText(
    'Sucursal, Región, Comuna, Dirección',
  );
  const list = getByTestId('listBranches');

  fireEvent(searchInput, 'onChangeText', 'Antofagasta');

  // Then
  await waitFor(() => {
    expect(list.props.data.length).toBe(3);
  });
});

test('filter list by region', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When
  const {getByTestId} = render(<Branches />);
  const list = getByTestId('listBranches');
  const regionSelector = getByTestId('regions');

  fireEvent(regionSelector, 'onPress');
  fireEvent(getByTestId('item-6'), 'onPress', {});

  // Then
  await waitFor(() => {
    expect(list.props.data.length).toBe(7);
  });
});

test('filter list by region and commune', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When
  const {getByTestId} = render(<Branches />);
  const list = getByTestId('listBranches');
  const regionSelector = getByTestId('regions');
  const communeSelector = getByTestId('commune');

  fireEvent(regionSelector, 'onPress');
  fireEvent(getByTestId('item-4'), 'onPress', {});

  fireEvent(communeSelector, 'onPress');
  fireEvent(getByTestId('item-1'), 'onPress', {});

  // Then
  await waitFor(() => {
    expect(list.props.data.length).toBe(1);
  });
});

test('item without cords error redirect to map', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When
  const {getByTestId, getByText, debug} = render(<Branches />);
  debug();
  const branchItem = getByTestId('viewOnMap-Antofagasta Neo Rentas');
  // debug();
  fireEvent(branchItem, 'onPress');
  // Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(0);
    expect(
      getByText(
        'Actualmente no está disponible la visualización de tiendas en el mapa',
      ),
    ).toBeTruthy();
  });
});

test('item with cords redirect to map', async () => {
  // Given
  apiBranches.getBranches.mockResolvedValue(mockData.branches);
  apiRegions.getRegions.mockResolvedValue(mockData.regions);

  // When
  const {getByTestId} = render(<Branches />);
  // debug();
  const branchItem = getByTestId('viewOnMap-Buin');
  // // debug();
  fireEvent(branchItem, 'onPress');
  // // Then
  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('BranchesMap', {
      branch: {
        address: 'José Manuel Balmaceda 86',
        commune: 'Buin',
        communeId: '6',
        days: 'Lunes a Viernes',
        key: 3,
        latLng: '-33.733093054131494, -70.73686610259867',
        name: 'Buin',
        region: 'Región Metropolitana de Santiago',
        regionId: '81',
        schedule: ' 10:00 - 19:30',
      },
    });
  });
});
