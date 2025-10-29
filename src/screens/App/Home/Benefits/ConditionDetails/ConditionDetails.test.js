import React from 'react';
import {render} from 'utils/test/setup';
import ConditionDetails from './ConditionDetails';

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
        resource: 'Contenido',
        title: 'Titulo',
        mode: 1,
      },
    }),
  };
});

test('display content', () => {
  // Given

  // When
  const {getByText} = render(<ConditionDetails />);
  // Then
  expect(getByText('Contenido')).toBeTruthy();
});
