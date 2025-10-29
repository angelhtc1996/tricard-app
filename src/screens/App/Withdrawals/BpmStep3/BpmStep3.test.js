import React from 'react';
import {store, render, fireEvent, waitFor} from 'utils/test/setup';
import BpmStep3 from './BpmStep3';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {
  setupAccountTypes,
  setupBanks,
  setupWithdrawalBeginning,
} from 'store/modules/withdrawal/withdrawal.actions';
import * as withdrawal from 'store/modules/withdrawal';

import * as ApiOauth from 'services/TRICOT/OAUTH2';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api022 from 'services/TRICOT/TRICOR022';
import * as Api023 from 'services/TRICOT/TRICOR023';
import * as Api061 from 'services/TRICOT/TRICOR061';
import mockData from 'utils/test/data';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';

ApiOauth.getAccessToken = jest.fn();
Api001.signInWithCredentials = jest.fn();

Api022.getAccountTypes = jest.fn();
Api023.getBanks = jest.fn();
Api016.getCurrentCustomer = jest.fn();
Api061.withdrawalBeginning = jest.fn();
withdrawal.setwithdrawalData = jest.fn();

const mockSummary = jest.fn();

jest.mock('components/App/Screens/Withdrawals/Summary/Summary', () => props => {
  // console.log('Props', props);
  mockSummary(props);
  return <mockSummary />;
});

const initialSetup = async () => {
  ApiOauth.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  await store.dispatch(setupUserAuth());
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  Api023.getBanks.mockResolvedValue(mockData.TRICOR023);
  await store.dispatch(setupBanks());
  Api022.getAccountTypes.mockResolvedValue(mockData.TRICOR022);
  await store.dispatch(setupAccountTypes());
  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  await store.dispatch(setupWithdrawalBeginning());
};

it('Api call account types and banks', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {queryByText} = render(<BpmStep3 />);
  // const elem = getByText('Correo electrónico');

  // Then
  await waitFor(() => {
    expect(Api022.getAccountTypes).toHaveBeenCalledTimes(1);
    expect(Api023.getBanks).toHaveBeenCalledTimes(1);
    expect(queryByText('Correo electrónico')).toBe(null);
  });
});

it('Request email if customer does not have', async () => {
  // Given
  let data = {...mockData.TRICOR016};
  data.email = null;
  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(setupCustomer());

  // When
  const {getByPlaceholderText} = render(<BpmStep3 />);
  // Then
  await waitFor(() => {
    expect(getByPlaceholderText('Ingrese su correo electrónico')).toBeTruthy();
  });
});

it('Submit form with valid data', async () => {
  // Given
  await initialSetup();

  // When
  const {getByText, getByPlaceholderText, getByTestId} = render(<BpmStep3 />);

  const accountInput = getByPlaceholderText('Ingrese su número de cuenta');
  fireEvent(accountInput, 'onChange', {nativeEvent: {text: '12345678'}});
  const bank = getByTestId('bank');
  const accountType = getByTestId('accountType');

  fireEvent(bank, 'onPress');
  fireEvent(getByTestId('item-6'), 'onPress');

  fireEvent(accountType, 'onPress');
  fireEvent(getByTestId('item-2'), 'onPress');

  fireEvent(getByText('Siguiente'), 'onPress');
  // Then
  await waitFor(async () => {
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledTimes(1);
    const data = {
      bankInformation: {
        bankId: 6,
        bank: 'BANCO DE CHILE',
        accountTypeId: 2,
        accountType: 'Cuenta Corriente',
        accountNumber: '12345678',
        email: 'marcela@tricot.cl',
      },
    };
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledWith(data);
  });
});

it('Submit form without bank', async () => {
  // Given
  await initialSetup();

  // When
  const {getByText, getByPlaceholderText, debug, getByTestId} = render(
    <BpmStep3 />,
  );

  const accountInput = getByPlaceholderText('Ingrese su número de cuenta');
  fireEvent(accountInput, 'onChange', {nativeEvent: {text: '12345678'}});
  const accountType = getByTestId('accountType');

  fireEvent(accountType, 'onPress');
  fireEvent(getByTestId('item-2'), 'onPress');

  fireEvent(getByText('Siguiente'), 'onPress');
  // Then
  await waitFor(async () => {
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledTimes(0);
    expect(getByText('Debes seleccionar tu banco')).toBeTruthy();
  });
});

it('Submit form without account type and without bank', async () => {
  // Given
  await initialSetup();

  // When
  const {getByText} = render(<BpmStep3 />);

  fireEvent(getByText('Siguiente'), 'onPress');
  // Then
  await waitFor(async () => {
    expect(withdrawal.setwithdrawalData).toHaveBeenCalledTimes(0);
    expect(getByText('Debes seleccionar tu banco')).toBeTruthy();
    expect(getByText('Debes seleccionar tu tipo de cuenta')).toBeTruthy();
    expect(getByText('Debes ingresar un número de cuenta')).toBeTruthy();
  });
});

it('Error 500 banks endpoint', async () => {
  // Given
  Api023.getBanks.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByText} = render(<BpmStep3 />);
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});
