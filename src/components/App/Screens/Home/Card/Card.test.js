import React from 'react';
import {render, store, fireEvent, waitFor} from 'utils/test/setup';

import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUserAuth} from 'store/modules/auth/auth.actions';
import * as Api001 from 'services/TRICOT/TRICOR001';
import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api048 from 'services/TRICOT/TRICOR048';

import Card from './Card';

Api016.getCurrentCustomer = jest.fn();
Api001.signInWithCredentials = jest.fn();
Api048.setCreditCardStatus = jest.fn();

test('change status success', async () => {
  //Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api048.setCreditCardStatus.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  //When
  const {getByTestId, debug} = render(
    <Card
      title={'Numero Visa'}
      entityCode={1}
      productCode={3}
      showAmountDetail={true}
      openModalAmount={() => jest.fn()}
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
    />,
  );

  const switchElem = getByTestId('switchState');

  fireEvent(switchElem, 'onValueChange');

  //Then
  await waitFor(() => {
    expect(Api048.setCreditCardStatus).toHaveBeenCalledTimes(1);
  });
});

test('change status error', async () => {
  //Given
  Api001.signInWithCredentials.mockResolvedValue(mockData.TRICOR001);
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  Api048.setCreditCardStatus.mockRejectedValue('Error');
  await store.dispatch(setupCustomer());
  await store.dispatch(setupUserAuth());

  //When
  const {getByTestId, getByText} = render(
    <Card
      title={'Numero Visa'}
      entityCode={1}
      productCode={3}
      showAmountDetail={true}
      openModalAmount={() => jest.fn()}
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
    />,
  );

  const switchElem = getByTestId('switchState');

  fireEvent(switchElem, 'onValueChange');

  //Then
  await waitFor(() => {
    expect(getByText('Error al cambiar el estado del producto.')).toBeTruthy();
  });
});
