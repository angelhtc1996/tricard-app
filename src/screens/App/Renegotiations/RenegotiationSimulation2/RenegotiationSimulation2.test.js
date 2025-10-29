import React from 'react';
import {render, fireEvent, store, waitFor} from 'utils/test/setup';
import RenegotationSimulation2 from './RenegotiationSimulation2';

import * as Api056 from 'services/TRICOT/TRICOR056';
import * as Api079 from 'services/TRICOT/TRICOR079';
import * as Api080 from 'services/TRICOT/TRICOR080';
import * as insuranceApi from 'services/WP/getInsurances';
import mockData from 'utils/test/data';
import {
  setupBeginning,
  setupSimulation,
} from 'store/modules/renegotiations/renegotiations.actions';
import {setupInsurances} from 'store/modules/withdrawal/withdrawal.actions';

Api056.getInsurances = jest.fn();
Api079.renegotiationsBeginning = jest.fn();
Api080.renegotiationsSimulation = jest.fn();
insuranceApi.getInsurance = jest.fn();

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
        deferral: 1,
      },
    }),
  };
});

const initialSetup = async () => {
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  await store.dispatch(setupInsurances());
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  await store.dispatch(setupBeginning());
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  await store.dispatch(setupSimulation());
  insuranceApi.getInsurance.mockResolvedValue(mockData.insurances);
};

test('render amounts', async () => {
  // Given
  await initialSetup();
  // When
  const {getByTestId, queryByText} = render(<RenegotationSimulation2 />);
  // Then
  await waitFor(() => {
    expect(getByTestId('totalDebt')).toHaveTextContent('$469.222');
    expect(getByTestId('financingAmount')).toHaveTextContent('$132.000');
    expect(getByTestId('deferralName')).toHaveTextContent('SIN DIFERIMIENTO');
    expect(getByTestId('quotas')).toHaveTextContent('6');
    expect(getByTestId('quotaAmount')).toHaveTextContent('$60.842');
    expect(getByTestId('tnm')).toHaveTextContent('0%');
    expect(getByTestId('cae')).toHaveTextContent('1,47%');
    expect(getByTestId('total')).toHaveTextContent('$365.052');
    // expect(queryByText('Requisitos de la cuenta')).toBe(null);
  });
});

test('display terms and conditions', async () => {
  // Given
  await initialSetup();
  // When
  const {getByText} = render(<RenegotationSimulation2 />);
  fireEvent(getByText('Ver condiciones'), 'onPress');
  // Then
  await waitFor(() => {
    expect(getByText('Requisitos de la cuenta')).toBeTruthy();
  });
});
