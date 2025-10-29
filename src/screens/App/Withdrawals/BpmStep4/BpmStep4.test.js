import React from 'react';
import {render, waitFor, store, fireEvent} from 'utils/test/setup';
import BpmStep4 from './BpmStep4';
import {setSuperMode, setwithdrawalData} from 'store/modules/withdrawal';

import * as ApiOauth from 'services/TRICOT/OAUTH2';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api024 from 'services/TRICOT/TRICOR024';
import * as Api057 from 'services/TRICOT/TRICOR057';
import * as Api061 from 'services/TRICOT/TRICOR061';
import * as Api063 from 'services/TRICOT/TRICOR063';
import * as Api065 from 'services/TRICOT/TRICOR065';
import * as Api083 from 'services/TRICOT/TRICOR083';
import * as Api084 from 'services/TRICOT/TRICOR084';
import {
  setupPaymentMethods,
  setupWithdrawalBeginning,
} from 'store/modules/withdrawal/withdrawal.actions';
import mockData from 'utils/test/data';
import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {setupCustomer} from 'store/modules/customer/customer.actions';

ApiOauth.getAccessToken = jest.fn();
Api001.signInWithCredentials = jest.fn();
Api016.getCurrentCustomer = jest.fn();
Api024.getPaymentMethods = jest.fn();
Api057.updateInsurances = jest.fn();
Api061.withdrawalBeginning = jest.fn();
Api063.withdrawalsConfirmation = jest.fn();
Api065.getWithdrawalState = jest.fn();
Api083.requestWithdrawalOTP = jest.fn();
Api084.validateWithdrawalOTP = jest.fn();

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

const data = {
  bankInformation: {
    bankId: 6,
    bank: 'BANCO SANTANDER',
    accountTypeId: 2,
    accountType: 'Cuenta Corriente',
    accountNumber: '98761234',
    email: 'marcela@tricot.cl',
  },
  plan: {
    id: '47132121',
    planCode: 22,
    planName: '22 - AVANCE EN CUOTAS WEB',
    quotas: 4,
    quotaAmount: 130773,
    total: 523092,
    rate: null,
    termCode: 4,
    deferralCode: 1,
    deferralName: '1 - SIN DIFERIMIENTO  |  21.98',
    dueDate: '2022-06-05',
    tnm: 1.6,
    cae: 21.98,
  },
};

const initialSetup = async () => {
  ApiOauth.getAccessToken.mockResolvedValue(mockData.OAUTH2);
  await store.dispatch(setupAccessToken());
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  await store.dispatch(setupUserAuth());
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  Api061.withdrawalBeginning.mockResolvedValue(mockData.TRICOR061);
  await store.dispatch(setupWithdrawalBeginning());
};

test('display summary', async () => {
  // Given
  await store.dispatch(setwithdrawalData(data));

  // When
  const {getByTestId} = render(<BpmStep4 />);

  const accountType = getByTestId('accountType');
  const accountNumber = getByTestId('accountNumber');
  const bank = getByTestId('bank');
  const customerEmail = getByTestId('customerEmail');

  // Then
  await waitFor(() => {
    expect(accountType).toHaveTextContent('Cuenta Corriente');
    expect(accountNumber).toHaveTextContent('98761234');
    expect(bank).toHaveTextContent('BANCO SANTANDER');
    expect(customerEmail).toHaveTextContent('marcela@tricot.cl');
  });
});

test('normal withdrawal not call tricor083 if term condition is not checked', async () => {
  // Given
  Api024.getPaymentMethods.mockResolvedValue([
    {
      id: 1,
      name: 'Abono en cuenta',
      active: true,
    },
  ]);
  await store.dispatch(setupPaymentMethods());

  await store.dispatch(setSuperMode(false));

  // When
  const {getByTestId} = render(<BpmStep4 />);

  const btnConfirm = getByTestId('requestOtpBtn');
  fireEvent(btnConfirm, 'onPress');

  await waitFor(() => {
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(0);
  });
});

test('normal withdrawal call tricor083 after confirm', async () => {
  // Given
  await initialSetup();
  Api024.getPaymentMethods.mockResolvedValue([
    {
      id: 1,
      name: 'Abono en cuenta',
      active: true,
    },
  ]);
  Api084.validateWithdrawalOTP.mockResolvedValue({code: 0, message: 'SUCCESS'});
  Api057.updateInsurances.mockResolvedValue({code: 0, description: 'SUCCESS'});
  Api083.requestWithdrawalOTP.mockResolvedValue({
    code: 0,
    message: 'SUCCESS',
    maskedDestination: 'XXXX4321',
  });
  Api063.withdrawalsConfirmation.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
    parentInstanceId: 1234,
    statusDepTransaction: 'DEPOSIT_APPROVE_ONLINE',
    statusDescription: 'DESCRIPTION',
    isRetry: false,
  });
  await store.dispatch(setupPaymentMethods());
  await store.dispatch(setSuperMode(false));

  // When
  const {getByTestId} = render(<BpmStep4 />);

  const checkBox = getByTestId('term-condition');
  fireEvent(checkBox, 'onPress');

  const btnConfirm = getByTestId('requestOtpBtn');
  fireEvent(btnConfirm, 'onPress');

  await waitFor(() => {
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(1);
    fireEvent(getByTestId('verification-code'), 'onChange', '123456');
    fireEvent(getByTestId('confirmOtpBtn'), 'onPress');
  });

  await waitFor(() => {
    expect(Api084.validateWithdrawalOTP).toHaveBeenCalledTimes(1);
    expect(Api063.withdrawalsConfirmation).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('BpmResult');
  });
});

test('tricor063 get error', async () => {
  // Given
  await initialSetup();
  Api063.withdrawalsConfirmation.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  Api083.requestWithdrawalOTP.mockResolvedValue({
    code: 0,
    message: 'SUCCESS',
    maskedDestination: 'XXXXX4321',
  });
  Api084.validateWithdrawalOTP.mockResolvedValue({code: 0, message: 'SUCCESS'});
  Api024.getPaymentMethods.mockResolvedValue([
    {
      id: 1,
      name: 'Abono en cuenta',
      active: true,
    },
  ]);
  await store.dispatch(setupPaymentMethods());
  await store.dispatch(setSuperMode(false));

  // When
  const {getByTestId, getByText} = render(<BpmStep4 />);

  const checkBox = getByTestId('term-condition');
  fireEvent(checkBox, 'onPress');

  const btnConfirm = getByTestId('requestOtpBtn');
  fireEvent(btnConfirm, 'onPress');

  await waitFor(() => {
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(1);
    fireEvent(getByTestId('verification-code'), 'onChange', '123456');
    fireEvent(getByTestId('confirmOtpBtn'), 'onPress');
  });

  await waitFor(() => {
    expect(Api084.validateWithdrawalOTP).toHaveBeenCalledTimes(1);
    expect(Api063.withdrawalsConfirmation).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('tricor024 get error', async () => {
  // Given
  Api024.getPaymentMethods.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );

  // When
  const {getByText} = render(<BpmStep4 />);

  await waitFor(() => {
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('super withdrawal not call tricor063 after confirm', async () => {
  // Given
  await initialSetup();
  Api065.getWithdrawalState.mockResolvedValue(mockData.TRICOR065);
  Api083.requestWithdrawalOTP.mockResolvedValue({
    code: 0,
    message: 'SUCCESS',
    maskedDestination: 'XXXX4321',
  });
  Api084.validateWithdrawalOTP.mockResolvedValue({code: 0, message: 'SUCCESS'});

  Api024.getPaymentMethods.mockResolvedValue([
    {
      id: 1,
      name: 'Abono en cuenta',
      active: true,
    },
  ]);
  await store.dispatch(setupPaymentMethods());
  await store.dispatch(setSuperMode(true));

  // When
  const {getByTestId} = render(<BpmStep4 />);

  const checkBox = getByTestId('term-condition');
  fireEvent(checkBox, 'onPress');

  const btnConfirm = getByTestId('requestOtpBtn');
  fireEvent(btnConfirm, 'onPress');

  await waitFor(() => {
    expect(Api063.withdrawalsConfirmation).toHaveBeenCalledTimes(0);
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(1);
    fireEvent(getByTestId('verification-code'), 'onChange', '123456');
    fireEvent(getByTestId('confirmOtpBtn'), 'onPress');
  });

  let webview;
  await waitFor(() => {
    expect(Api084.validateWithdrawalOTP).toHaveBeenCalledTimes(1);
    webview = getByTestId('webview');
  });

  fireEvent(webview, 'onClose');

  await waitFor(() => {
    expect(Api065.getWithdrawalState).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledTimes(1);
    expect(mockedNavigate).toHaveBeenCalledWith('BpmResult');
  });
});

it('Submit form with valid data and incomplete OTP', async () => {
  // Given
  await initialSetup();

  // When
  const {getByText, getByTestId} = render(<BpmStep4 />);
  const checkBox = getByTestId('term-condition');
  fireEvent(checkBox, 'onPress');

  fireEvent(getByTestId('requestOtpBtn'), 'onPress');
  // Then
  await waitFor(async () => {
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(1);
    fireEvent(getByTestId('confirmOtpBtn'), 'onPress');
  });

  await waitFor(async () => {
    expect(Api084.validateWithdrawalOTP).toHaveBeenCalledTimes(0);
    expect(getByText('Código incompleto')).toBeTruthy();
  });
});

it('Error 500 tricor083', async () => {
  // Given
  await initialSetup();
  Api083.requestWithdrawalOTP.mockRejectedValue({
    message: 'api.500_error_title:api.500_error_message',
  });
  await store.dispatch(setSuperMode(false));
  // When
  const {getByText, getByTestId} = render(<BpmStep4 />);

  const checkBox = getByTestId('term-condition');
  fireEvent(checkBox, 'onPress');

  const btnConfirm = getByTestId('requestOtpBtn');
  fireEvent(btnConfirm, 'onPress');

  // Then
  await waitFor(() => {
    expect(Api083.requestWithdrawalOTP).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});
