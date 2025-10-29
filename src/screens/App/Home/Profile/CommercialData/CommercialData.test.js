import React from 'react';
import {render, fireEvent, waitFor, store} from 'utils/test/setup';
import CommercialData from './CommercialData';

import * as Api0054 from 'services/TRICOT/TRICOR054';
import * as Api0016 from 'services/TRICOT/TRICOR016';

import * as Api0041 from 'services/TRICOT/TRICOR041';
import * as Api0042 from 'services/TRICOT/TRICOR042';
import * as Api0043 from 'services/TRICOT/TRICOR043';
import * as Api0044 from 'services/TRICOT/TRICOR044';
import * as Api0045 from 'services/TRICOT/TRICOR045';

import {setupCustomer} from 'store/modules/customer/customer.actions';
import {
  setupProfessions,
  setupOccupations,
  setupActivities,
  setupFundorigins,
  setupCommercialStatuses,
} from 'store/modules/profile/profile.actions';
import mockData from 'utils/test/data';

Api0016.getCurrentCustomer = jest.fn();
Api0054.updateCommercialData = jest.fn();
Api0041.getCommercialStatuses = jest.fn();
Api0042.getFundorigins = jest.fn();
Api0043.getOccupations = jest.fn();
Api0044.getProfessions = jest.fn();
Api0045.getActivities = jest.fn();

const initialSetup = async () => {
  Api0016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  await store.dispatch(setupCustomer());

  Api0041.getCommercialStatuses.mockResolvedValue([
    {
      value: '1',
      label: 'No informada',
    },
    {
      value: '2',
      label: 'Empresario',
    },
    {
      value: '3',
      label: 'Empleado dependiente',
    },
    {
      value: '4',
      label: 'Otro',
    },
  ]);
  Api0042.getFundorigins.mockResolvedValue([
    {
      value: '9',
      label: 'Dependiente con Previred',
    },
    {
      value: '8',
      label: 'Dependiente con Profesión',
    },
    {
      value: '7',
      label: 'Difunto',
    },
    {
      value: '6',
      label: 'FFAA',
    },
  ]);
  Api0043.getOccupations.mockResolvedValue([
    {
      value: '1',
      label: 'ABOGADO',
    },
    {
      value: '2',
      label: 'ACTOR',
    },
    {
      value: '3',
      label: 'ACTUARIO',
    },
    {
      value: '4',
      label: 'ACUPUNTURISTA',
    },
    {
      value: '5',
      label: 'ADMINISTRATIVO',
    },
  ]);
  Api0044.getProfessions.mockResolvedValue([
    {
      value: '1',
      label: 'ABOGADO',
    },
    {
      value: '2',
      label: 'ADMINISTRATIVO',
    },
    {
      value: '3',
      label: 'ANALISTA',
    },
    {
      value: '4',
      label: 'ARQUITECTO',
    },
    {
      value: '5',
      label: 'ASESORA DEL HOGAR',
    },
  ]);
  Api0045.getActivities.mockResolvedValue([
    {
      value: '1',
      label: 'ACTIVIDADES AGRICOLAS',
    },
    {
      value: '2',
      label: 'AGENCIA DE ADUANAS',
    },
    {
      value: '3',
      label: 'AGRICULTURA',
    },
    {
      value: '4',
      label: 'ARMAMENTOS',
    },
    {
      value: '5',
      label: 'ARTISTA',
    },
  ]);

  await store.dispatch(setupProfessions());
  await store.dispatch(setupOccupations());
  await store.dispatch(setupActivities());
  await store.dispatch(setupFundorigins());
  await store.dispatch(setupCommercialStatuses());
};

test('submit valid form', async () => {
  // Given
  await initialSetup();

  // When
  const {getByTestId, getByText} = render(<CommercialData />);

  const professionElem = getByTestId('profession');
  const occupationElem = getByTestId('occupation');
  const activityElem = getByTestId('activity');
  const fundOriginElem = getByTestId('fundOrigin');
  const commercialTypeElem = getByTestId('commercialType');

  const companyInput = getByTestId('company');

  fireEvent(professionElem, 'onPress', {});
  fireEvent(getByTestId('item-4'), 'onPress');

  fireEvent(occupationElem, 'onPress', {});
  fireEvent(getByTestId('item-5'), 'onPress');

  fireEvent(activityElem, 'onPress', {});
  fireEvent(getByTestId('item-1'), 'onPress');

  fireEvent(fundOriginElem, 'onPress', {});
  fireEvent(getByTestId('item-8'), 'onPress');

  fireEvent(commercialTypeElem, 'onPress', {});
  fireEvent(getByTestId('item-4'), 'onPress');

  fireEvent(companyInput, 'onChange', {nativeEvent: {text: 'ionix'}});

  const submitBtn = getByText('Guardar Cambios');

  fireEvent(submitBtn, 'onPress');

  // Then
  await waitFor(() => {
    expect(Api0054.updateCommercialData).toHaveBeenCalledTimes(1);
  });
});

test('submit form without occupation', async () => {
  // Given
  await initialSetup();
  Api0054.updateCommercialData.mockRejectedValue(
    new Error('api.400_error_title:api.400_error_message'),
  );

  // When
  const {getByTestId, getByText} = render(<CommercialData />);

  const professionElem = getByTestId('profession');
  const activityElem = getByTestId('activity');
  const fundOriginElem = getByTestId('fundOrigin');
  const commercialTypeElem = getByTestId('commercialType');

  const companyInput = getByTestId('company');

  fireEvent(professionElem, 'onPress', {});
  fireEvent(getByTestId('item-4'), 'onPress');

  fireEvent(activityElem, 'onPress', {});
  fireEvent(getByTestId('item-1'), 'onPress');

  fireEvent(fundOriginElem, 'onPress', {});
  fireEvent(getByTestId('item-8'), 'onPress');

  fireEvent(commercialTypeElem, 'onPress', {});
  fireEvent(getByTestId('item-4'), 'onPress');

  fireEvent(companyInput, 'onChange', {nativeEvent: {text: 'ionix'}});

  const submitBtn = getByText('Guardar Cambios');

  fireEvent(submitBtn, 'onPress');

  //Then
  await waitFor(() => {
    expect(Api0054.updateCommercialData).toHaveBeenCalledTimes(1);
    expect(
      getByText(
        'Por favor revisa los datos ingresados, uno o más de los datos que ingresaste tienen un error.',
      ),
    ).toBeTruthy();
  });
});
