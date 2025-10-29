import React from 'react';
import {render, store, waitFor} from 'utils/test/setup';
import * as Api068 from 'services/TRICOT/TRICOR068';

import Products from './Products';
import mockData from 'utils/test/data';
import {setupProducts} from 'store/modules/customer/customer.actions';
import {setProduct} from 'store/modules/customer';

Api068.getCustomerProducts = jest.fn();

test('get error from products service', async () => {
  // Given
  Api068.getCustomerProducts.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByText} = render(
    <Products
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
      openPage={jest.fn()}
    />,
  );
  // Then
  await waitFor(async () => {
    expect(store.getState().customer.products.length).toBe(0);
    expect(
      getByText(
        'No pudimos cargar tu información. Por favor inténtalo nuevamente.',
      ),
    ).toBeTruthy();
  });
});

test('select first product by default', async () => {
  // Given
  Api068.getCustomerProducts.mockResolvedValue(mockData.TRICOR068.products);
  // await store.dispatch(setupProducts());

  // When
  render(
    <Products
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
      openPage={jest.fn()}
    />,
  );
  // debug();
  // Then
  await waitFor(async () => {
    // debug();
    expect(store.getState().customer.products.length).toBe(2);
    expect(store.getState().customer.productSelected.productCode).toBe(1);
  });
});

test('select product according customer preference', async () => {
  // Given
  Api068.getCustomerProducts.mockResolvedValue(mockData.TRICOR068.products);
  await store.dispatch(setProduct({entityCode: 1, productCode: 3}));
  // When
  render(
    <Products
      onLoader={jest.fn()}
      loaderCancel={jest.fn()}
      openPage={jest.fn()}
    />,
  );
  // debug();
  // Then
  await waitFor(async () => {
    // debug();
    expect(store.getState().customer.products.length).toBe(2);
    expect(store.getState().customer.productSelected.productCode).toBe(3);
  });
});
