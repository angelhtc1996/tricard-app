import React from 'react';
import {fireEvent, render} from 'utils/test/setup';

import ProfileMenu from './ProfileMenu';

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

test('display menu options', () => {
  //Given
  //When
  const {getByText} = render(<ProfileMenu />);

  expect(getByText('Datos personales')).toBeTruthy();
  expect(getByText('Datos comerciales')).toBeTruthy();
  expect(getByText('Cambio de contraseña')).toBeTruthy();
  expect(getByText('Cambio de email')).toBeTruthy();
  expect(getByText('Cambio de teléfono')).toBeTruthy();
});

test('display menu options', () => {
  //Given
  //When
  const {getByText} = render(<ProfileMenu />);
  const personalDataOption = getByText('Datos personales');
  fireEvent(personalDataOption, 'onPress');
  expect(mockedNavigate).toHaveBeenCalledTimes(1);
  expect(mockedNavigate).toHaveBeenCalledWith('PersonalInformation');
});
