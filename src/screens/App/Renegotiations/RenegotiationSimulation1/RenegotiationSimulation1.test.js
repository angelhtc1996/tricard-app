import React from 'react';
import {render, fireEvent, store, waitFor} from 'utils/test/setup';
import RenegotationSimulation1 from './RenegotiationSimulation1';

import * as Api056 from 'services/TRICOT/TRICOR056';
import * as Api079 from 'services/TRICOT/TRICOR079';
import * as Api080 from 'services/TRICOT/TRICOR080';
import * as insuranceApi from 'services/WP/getInsurances';
import mockData from 'utils/test/data';
import {setupBeginning} from 'store/modules/renegotiations/renegotiations.actions';
import {setupInsurances} from 'store/modules/withdrawal/withdrawal.actions';

Api056.getInsurances = jest.fn();
Api079.renegotiationsBeginning = jest.fn();
Api080.renegotiationsSimulation = jest.fn();
insuranceApi.getInsurance = jest.fn();

const initialSetup = async () => {
  Api056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  await store.dispatch(setupInsurances());
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);
  await store.dispatch(setupBeginning());
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  insuranceApi.getInsurance.mockResolvedValue(mockData.insurances);
};

test('amount less than 5000', async () => {
  // Given
  await initialSetup();
  // When
  const {getByPlaceholderText, getByText, getByTestId} = render(
    <RenegotationSimulation1 />,
  );

  const amountInput = getByPlaceholderText('Ingrese pie');
  const quotaSelector = getByTestId('quota');
  const deferralSelector = getByTestId('deferral');

  const btn = getByText('Simular');

  fireEvent(amountInput, 'onChange', {nativeEvent: {text: '1000'}});
  fireEvent(quotaSelector, 'onPress');
  fireEvent(getByTestId('item-6'), 'onPress');

  fireEvent(deferralSelector, 'onPress');
  fireEvent(getByTestId('item-1'), 'onPress');

  fireEvent(btn, 'onPress');
  // Then
  await waitFor(() => {
    expect(getByText('$469.222')).toBeTruthy();
    expect(
      getByText('La cantidad a solicitar debe ser mayor o igual a $5.000'),
    ).toBeTruthy();
    expect(insuranceApi.getInsurance).toHaveBeenCalledTimes(1);
    expect(Api080.renegotiationsSimulation).toHaveBeenCalledTimes(0);
  });
});

test('Success called 080, valid amount', async () => {
  // Given
  await initialSetup();
  // When
  const {getByPlaceholderText, getByText} = render(<RenegotationSimulation1 />);

  const amountInput = getByPlaceholderText('Ingrese pie');
  const btn = getByText('Simular');

  fireEvent(amountInput, 'onChange', {nativeEvent: {text: '6000'}});
  fireEvent(btn, 'onPress');
  // Then
  await waitFor(() => {
    expect(getByText('$469.222')).toBeTruthy();
    expect(insuranceApi.getInsurance).toHaveBeenCalledTimes(1);
    expect(Api080.renegotiationsSimulation).toHaveBeenCalledTimes(1);
  });
});
