import React from 'react';
import {render, store, fireEvent, waitFor} from 'utils/test/setup';
import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {resetCustomerState, setProduct} from 'store/modules/customer';
import {setupUserAuth} from 'store/modules/auth/auth.actions';
import LockCard from './LockCard';

import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api038 from 'services/TRICOT/TRICOR038';
import * as Api039 from 'services/TRICOT/TRICOR039';
import * as Api048 from 'services/TRICOT/TRICOR048';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as OAUTH2 from 'services/TRICOT/OAUTH2';

OAUTH2.getAccessToken = jest.fn();
Api016.getCurrentCustomer = jest.fn();
Api001.signInWithCredentials = jest.fn();
Api038.getNegativeRecords = jest.fn();
Api039.setNegativeRecords = jest.fn();
Api048.setCreditCardStatus = jest.fn();

test('All switch are enabled except national purchases', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api038.getNegativeRecords.mockResolvedValue([{code: '3'}]);
  // await store.dispatch(resetCustomerState());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(true);

    expect(switchNat.props.value).toBe(false);
    expect(switchNat.props.disabled).toBe(false);

    expect(switchPre.props.value).toBe(true);
    expect(switchPre.props.disabled).toBe(false);

    expect(switchInt.props.value).toBe(true);
    expect(switchInt.props.disabled).toBe(false);
  });
});

test('All switch are enabled except international purchases', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}]);
  // await store.dispatch(resetCustomerState());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(true);

    expect(switchNat.props.value).toBe(true);
    expect(switchNat.props.disabled).toBe(false);

    expect(switchPre.props.value).toBe(true);
    expect(switchPre.props.disabled).toBe(false);

    expect(switchInt.props.value).toBe(false);
    expect(switchInt.props.disabled).toBe(false);
  });
});

test('All switch are enabled except no presential purchases', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api038.getNegativeRecords.mockResolvedValue([{code: '5'}]);
  // await store.dispatch(resetCustomerState());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(true);

    expect(switchNat.props.value).toBe(true);
    expect(switchNat.props.disabled).toBe(false);

    expect(switchPre.props.value).toBe(false);
    expect(switchPre.props.disabled).toBe(false);

    expect(switchInt.props.value).toBe(true);
    expect(switchInt.props.disabled).toBe(false);
  });
});

test('No presential and international purchases switches unavailable', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api038.getNegativeRecords.mockResolvedValue([{code: '5'}, {code: '3'}]);
  // await store.dispatch(resetCustomerState());
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(true);

    expect(switchNat.props.value).toBe(false);
    expect(switchNat.props.disabled).toBe(false);

    expect(switchPre.props.value).toBe(false);
    expect(switchPre.props.disabled).toBe(false);

    expect(switchInt.props.value).toBe(true);
    expect(switchInt.props.disabled).toBe(false);
  });
});

test('Change card status to unavailable', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}, {code: '3'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  fireEvent(switchCard, 'onValueChange');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  expect(Api048.setCreditCardStatus).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(false);

    expect(switchNat.props.value).toBe(false);
    expect(switchNat.props.disabled).toBe(true);

    expect(switchPre.props.value).toBe(false);
    expect(switchPre.props.disabled).toBe(true);

    expect(switchInt.props.value).toBe(false);
    expect(switchInt.props.disabled).toBe(true);
  });
});

test('Change card status to available', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}, {code: '3'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, debug} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');
  const switchNat = getByTestId('natStatus');
  const switchPre = getByTestId('preStatus');
  const switchInt = getByTestId('intStatus');

  fireEvent(switchCard, 'onValueChange');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api038.getNegativeRecords).toHaveBeenCalledTimes(1);
  expect(Api048.setCreditCardStatus).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(switchCard.props.value).toBe(true);

    expect(switchNat.props.value).toBe(false);
    expect(switchNat.props.disabled).toBe(false);

    expect(switchPre.props.value).toBe(true);
    expect(switchPre.props.disabled).toBe(false);

    expect(switchInt.props.value).toBe(false);
    expect(switchInt.props.disabled).toBe(false);
  });
});

test('get error from Change card status to available endpoint', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;
  Api048.setCreditCardStatus.mockRejectedValue('Error');

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}, {code: '3'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, getByText} = render(<LockCard />);

  const switchCard = getByTestId('cardStatus');

  fireEvent(switchCard, 'onValueChange');

  // Then
  // 4 int 3 nat 5 pre
  expect(Api048.setCreditCardStatus).toHaveBeenCalledTimes(1);
  await waitFor(async () => {
    expect(getByText('Error al cambiar el estado del producto.')).toBeTruthy();
  });
});

test('Change international purchase status to unavailable', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId} = render(<LockCard />);

  const switchInt = getByTestId('intStatus');

  fireEvent(switchInt, 'onValueChange');

  // Then
  await waitFor(async () => {
    expect(Api039.setNegativeRecords).toHaveBeenCalledTimes(1);
  });
});

test('Change national purchase status to unavailable', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId} = render(<LockCard />);
  const switchNat = getByTestId('natStatus');

  fireEvent(switchNat, 'onValueChange');

  // Then
  await waitFor(async () => {
    expect(Api039.setNegativeRecords).toHaveBeenCalledTimes(1);
  });
});

test('Change presential purchase status to unavailable', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId} = render(<LockCard />);
  const switchPre = getByTestId('preStatus');

  fireEvent(switchPre, 'onValueChange');

  // Then
  await waitFor(async () => {
    expect(Api039.setNegativeRecords).toHaveBeenCalledTimes(1);
  });
});

test('get error from set negative records endpoint', async () => {
  // Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  let data = {...mockData.TRICOR016};
  data.creditCardStatusCode = 22;
  Api039.setNegativeRecords.mockRejectedValue('Error');

  Api016.getCurrentCustomer.mockResolvedValue(data);
  await store.dispatch(resetCustomerState());
  Api038.getNegativeRecords.mockResolvedValue([{code: '4'}]);

  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  // When
  const {getByTestId, getByText} = render(<LockCard />);
  const switchPre = getByTestId('preStatus');

  fireEvent(switchPre, 'onValueChange');

  // Then
  await waitFor(async () => {
    expect(getByText('Error al cambiar el estado del producto.')).toBeTruthy();
  });
});
