import React from 'react';
import {render, store, fireEvent, waitFor} from 'utils/test/setup';
import EditAddress from './EditAddress';

import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api006 from 'services/TRICOT/TRICOR006';
import * as Api046 from 'services/TRICOT/TRICOR046';
import * as Api055 from 'services/TRICOT/TRICOR055';
import mockData from 'utils/test/data';
import {setupCustomer} from 'store/modules/customer/customer.actions';

import {
  setupCommunes,
  setupRegions,
} from 'store/modules/profile/profile.actions';

Api016.getCurrentCustomer = jest.fn();
Api006.getCommunes = jest.fn();
Api046.getRegions = jest.fn();
Api055.updatePersonalData = jest.fn();

const regions = [
  {
    value: 1,
    label: 'TARAPACÁ',
  },
  {
    value: 2,
    label: 'ANTOFAGASTA',
  },
  {
    value: 3,
    label: 'ATACAMA',
  },
];

const communes = [
  {
    value: '32',
    label: 'ALGARROBO',
  },
  {
    value: '2',
    label: 'CABILDO',
  },
  {
    value: '8',
    label: 'CALLE LARGA',
  },
];

test('submit valid form', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  Api046.getRegions.mockResolvedValue(regions);
  await store.dispatch(setupRegions());

  Api006.getCommunes.mockResolvedValue(communes);
  await store.dispatch(setupCommunes());

  // When
  const {getByText, getByTestId} = render(<EditAddress />);

  const region = getByTestId('region');
  const commune = getByTestId('commune');
  const apartment = getByTestId('apartment');
  const reference = getByTestId('reference');
  const streetInput = getByTestId('street');
  const numberInput = getByTestId('number');
  const btn = getByText('Guardar Cambios');

  fireEvent(streetInput, 'onChange', {nativeEvent: {text: 'El tesoro'}});
  fireEvent(apartment, 'onChange', {nativeEvent: {text: '1507'}});
  fireEvent(reference, 'onChange', {nativeEvent: {text: 'esquina Shell'}});
  fireEvent(numberInput, 'onChange', {nativeEvent: {text: '487'}});
  fireEvent(region, 'onPress');
  fireEvent(getByTestId('item-2'), 'onPress');

  fireEvent(commune, 'onPress');
  fireEvent(getByTestId('item-32'), 'onPress');

  fireEvent(btn, 'onPress', {});
  // Then
  await waitFor(() => {
    expect(Api055.updatePersonalData).toHaveBeenCalledTimes(1);
  });
});

test('submit invalid form', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  Api046.getRegions.mockResolvedValue(regions);
  await store.dispatch(setupRegions());

  Api006.getCommunes.mockResolvedValue(communes);
  await store.dispatch(setupCommunes());

  // When
  const {getByText, getByTestId, queryByText} = render(<EditAddress />);

  const streetInput = getByTestId('street');
  const numberInput = getByTestId('number');
  const btn = getByText('Guardar Cambios');

  fireEvent(streetInput, 'onChange', {nativeEvent: {text: ''}});
  fireEvent(numberInput, 'onChange', {nativeEvent: {text: '444'}});

  fireEvent(btn, 'onPress', {});
  // Then
  await waitFor(() => {
    expect(Api055.updatePersonalData).toHaveBeenCalledTimes(0);
    expect(getByText('Campo calle requerido.')).toBeTruthy();
    expect(queryByText('Campo número requerido.')).toBe(null);
  });
});

test('get error from endpoint', async () => {
  // Given
  Api055.updatePersonalData.mockRejectedValue(
    'api.400_error_title:api.400_error_message',
  );
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<EditAddress />);

  const btnSubmit = getByText('Guardar Cambios');

  fireEvent(btnSubmit, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api055.updatePersonalData).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Por favor revisa los datos ingresados, uno o más de los datos que ingresaste tienen un error.',
      ),
    ).toBeTruthy();
  });
});

test('get error from endpoint', async () => {
  // Given
  Api055.updatePersonalData.mockRejectedValue('Este es un error');
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<EditAddress />);

  const btnSubmit = getByText('Guardar Cambios');

  fireEvent(btnSubmit, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api055.updatePersonalData).toHaveBeenCalledTimes(1);
    expect(getByText('Este es un error')).toBeTruthy();
  });
});

test('get error from regions endpoint', async () => {
  // Given
  Api046.getRegions.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );

  // When
  const {getByText} = render(<EditAddress />);

  // Then
  await waitFor(() => {
    expect(Api046.getRegions).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('get error from communes endpoint', async () => {
  // Given
  Api006.getCommunes.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );

  // When
  const {getByText} = render(<EditAddress />);

  // Then
  await waitFor(() => {
    expect(Api006.getCommunes).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});
