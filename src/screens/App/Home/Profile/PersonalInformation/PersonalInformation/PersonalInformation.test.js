import React from 'react';
import {render, waitFor, fireEvent, store} from 'utils/test/setup';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import {
  setupMaritalStatuses,
  setupCountries,
} from 'store/modules/profile/profile.actions';

import mockData from 'utils/test/data';
import PersonalInformation from './PersonalInformation';
import * as Api016 from 'services/TRICOT/TRICOR016';
import * as Api040 from 'services/TRICOT/TRICOR040';
import * as Api050 from 'services/TRICOT/TRICOR050';
import * as Api055 from 'services/TRICOT/TRICOR055';

Api016.getCurrentCustomer = jest.fn();
Api050.getCountries = jest.fn();
Api040.getMaritalStatuses = jest.fn();
Api055.updatePersonalData = jest.fn();

const countries = [
  {value: '1', label: 'Chile'},
  {value: '2', label: 'Afgasnistan'},
  {value: '34', label: 'Brasil'},
];

const maritalStatuses = [
  {
    value: '0',
    label: 'NO INFORMADO',
  },
  {
    value: '1',
    label: 'SOLTERO/A',
  },
  {
    value: '2',
    label: 'CASADO/A',
  },
  {
    value: '3',
    label: 'VIUDO/A',
  },
  {
    value: '5',
    label: 'DIVORCIADO/A',
  },
];

test('display data', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  // When
  const {getByText} = render(<PersonalInformation />);

  // Then
  await waitFor(() => {
    expect(getByText('10344653-8')).toBeTruthy();
    expect(getByText('MARCELA TRUJILLO PORTALES')).toBeTruthy();
  });
});

test('submit valid form', async () => {
  // Given
  Api016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  Api050.getCountries.mockResolvedValue(countries);
  await store.dispatch(setupCountries());

  Api040.getMaritalStatuses.mockResolvedValue(maritalStatuses);
  await store.dispatch(setupMaritalStatuses());

  // When
  const {getByText, getByTestId} = render(<PersonalInformation />);

  const btnSubmit = getByText('Guardar cambios');
  const countrySelector = getByTestId('country');
  const maritalSelector = getByTestId('maritalStatus');

  fireEvent(countrySelector, 'onPress', {});
  fireEvent(getByTestId('item-34'), 'onPress');

  fireEvent(maritalSelector, 'onPress', {});
  fireEvent(getByTestId('item-5'), 'onPress');

  fireEvent(btnSubmit, 'onPress', {});

  // Then
  await waitFor(() => {
    expect(Api055.updatePersonalData).toHaveBeenCalledTimes(1);
    expect(
      getByText('Tus datos personales han sido actualizados con éxito.'),
    ).toBeTruthy();
  });
});

test('submit form without country', async () => {
  // Given
  let dataCustomer = {...mockData.TRICOR016};
  dataCustomer.countryCode = null;
  Api055.updatePersonalData.mockRejectedValue(
    'api.400_error_title:api.400_error_message',
  );
  Api016.getCurrentCustomer.mockResolvedValue(dataCustomer);
  await store.dispatch(setupCustomer());

  Api050.getCountries.mockResolvedValue(countries);
  await store.dispatch(setupCountries());

  Api040.getMaritalStatuses.mockResolvedValue(maritalStatuses);
  await store.dispatch(setupMaritalStatuses());

  // When
  const {getByText} = render(<PersonalInformation />);

  const btnSubmit = getByText('Guardar cambios');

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
