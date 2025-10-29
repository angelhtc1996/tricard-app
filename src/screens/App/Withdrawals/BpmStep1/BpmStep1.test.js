// jest.useFakeTimers();
import React from 'react';
import {render, waitFor, fireEvent} from 'utils/test/setup';

import BpmStep1 from './BpmStep1';
import mockData from 'utils/test/data';

import * as ApiInsurances from 'services/WP/getInsurances';
import * as Api056 from 'services/TRICOT/TRICOR056';
import * as Api061 from 'services/TRICOT/TRICOR061';
import * as Api062 from 'services/TRICOT/TRICOR062';

ApiInsurances.getInsurance = jest.fn();
Api061.withdrawalBeginning = jest.fn();
Api056.getInsurances = jest.fn();
Api062.withdrawalsSimulation = jest.fn();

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
      params: {},
    }),
  };
});

it('Called beginning', async () => {
  // Given
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  ApiInsurances.getInsurance.mockResolvedValue(mockData.insurances);

  // When
  const {getByTestId} = render(<BpmStep1 />);

  //Then
  await waitFor(() => {
    expect(Api061.withdrawalBeginning).toHaveBeenCalledTimes(1);
    expect(Api056.getInsurances).toHaveBeenCalledTimes(1);
    expect(ApiInsurances.getInsurance).toHaveBeenCalledTimes(1);
    const elem = getByTestId('maxAmount');
    expect(elem.props.children).toEqual('$1.300.000');
  });
});

it('Add valid amount > simulation called', async () => {
  // Given
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  ApiInsurances.getInsurance.mockResolvedValue(mockData.insurances);
  Api062.withdrawalsSimulation.mockResolvedValue(mockData.TRICOR062);

  // When
  const {getByPlaceholderText, getByText, getByTestId} = render(<BpmStep1 />);

  const input = getByPlaceholderText('Ingresa el monto a solicitar');
  fireEvent(input, 'onChange', {nativeEvent: {text: '500000'}});

  const quotaSelector = getByTestId('quota');
  const deferralSelector = getByTestId('deferral');

  //Seleccion de 6 cuotas
  fireEvent(quotaSelector, 'onPress');
  fireEvent(getByTestId('item-6'), 'onPress');

  //Seleccion sin diferimiento
  fireEvent(deferralSelector, 'onPress');
  fireEvent(getByTestId('item-1'), 'onPress');

  const button = getByText('Simular');
  fireEvent(button, 'onPress', {});
  // Then
  await waitFor(() => {
    expect(Api062.withdrawalsSimulation).toHaveBeenCalledTimes(1);
    expect(Api062.withdrawalsSimulation).toBeCalledWith(
      expect.objectContaining({
        amount: 500000,
        quota: 6,
        deferral: 1,
      }),
      expect.anything(),
      expect.anything(),
    );
  });
});

it('get error fromm simulation', async () => {
  // Given
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  ApiInsurances.getInsurance.mockResolvedValue(mockData.insurances);
  Api062.withdrawalsSimulation.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );

  // When
  const {getByPlaceholderText, getByText, getByTestId} = render(<BpmStep1 />);

  const input = getByPlaceholderText('Ingresa el monto a solicitar');
  fireEvent(input, 'onChange', {nativeEvent: {text: '500000'}});

  const quotaSelector = getByTestId('quota');
  const deferralSelector = getByTestId('deferral');

  //Seleccion de 6 cuotas
  fireEvent(quotaSelector, 'onPress');
  fireEvent(getByTestId('item-6'), 'onPress');

  //Seleccion sin diferimiento
  fireEvent(deferralSelector, 'onPress');
  fireEvent(getByTestId('item-1'), 'onPress');

  const button = getByText('Simular');
  fireEvent(button, 'onPress', {});
  // Then
  await waitFor(() => {
    expect(Api062.withdrawalsSimulation).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

it('Add invalid amount > simulation is not called', async () => {
  // Given
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  ApiInsurances.getInsurance.mockResolvedValue(mockData.insurances);

  // When
  const {getByPlaceholderText, getByText} = render(<BpmStep1 />);

  const input = getByPlaceholderText('Ingresa el monto a solicitar');
  fireEvent(input, 'onChange', {nativeEvent: {text: '5000000'}});

  const button = getByText('Simular');
  fireEvent(button, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(getByText('El monto no puede ser superior a $900.000')).toBeTruthy();
    expect(Api062.withdrawalsSimulation).toHaveBeenCalledTimes(0);
  });
});

it('Add amount less than 1000', async () => {
  // Given
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  ApiInsurances.getInsurance.mockResolvedValue(mockData.insurances);

  // When
  const {getByPlaceholderText, getByText} = render(<BpmStep1 />);

  const input = getByPlaceholderText('Ingresa el monto a solicitar');
  fireEvent(input, 'onChange', {nativeEvent: {text: '500'}});

  const button = getByText('Simular');
  fireEvent(button, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(
      getByText('La cantidad a solicitar debe ser mayor o igual a $1.000'),
    ).toBeTruthy();
    expect(Api062.withdrawalsSimulation).toHaveBeenCalledTimes(0);
  });
});

// it('Add valid input call simulation', () => {});
