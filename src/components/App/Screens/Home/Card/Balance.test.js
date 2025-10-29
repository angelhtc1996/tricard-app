import React from 'react';
import {render, waitFor, store} from 'utils/test/setup';

import mockData from 'utils/test/data';
import * as Api016 from 'services/TRICOT/TRICOR016';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import Balance from './Balance';
import {setProduct} from 'store/modules/customer';

Api016.getCurrentCustomer = jest.fn();

test('display available and used amount - credit case', async () => {
  //Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  await store.dispatch(
    setProduct({
      entityCode: 1,
      productCode: 2,
    }),
  );

  //When
  const {getByText} = render(<Balance openModalAmount={jest.fn()} />);

  //Then
  await waitFor(() => {
    expect(getByText('$1.424.995')).toBeTruthy();
    expect(getByText('$0')).toBeTruthy();
  });
});

test('display available amount - prepaid', async () => {
  //Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());
  await store.dispatch(
    setProduct({
      entityCode: 1,
      productCode: 3,
    }),
  );

  //When
  const {getByText} = render(<Balance openModalAmount={jest.fn()} />);

  //Then
  await waitFor(() => {
    expect(getByText('$142.499')).toBeTruthy();
  });
});
