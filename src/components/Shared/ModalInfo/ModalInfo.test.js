import React from 'react';
import ModalInfo from './ModalInfo';
import {fireEvent, render} from 'utils/test/setup';

import * as api from 'services/WP/getInsurances';
import mockData from 'utils/test/data';

api.getInsurance = jest.fn();

test('render component', async () => {
  // Given
  const data = {
    data: mockData.insurances,
    mode: 2,
    show: true,
    onCancel: jest.fn(),
  };

  // When
  const {getByText} = render(
    <ModalInfo
      data={data.data}
      mode={data.mode}
      show={data.show}
      onCancel={data.onCancel}
    />,
  );

  // Then
  expect(getByText('¿En qué consiste el seguro?')).toBeTruthy();
});

test('press description component', async () => {
  // Given
  const data = {
    data: mockData.insurances,
    mode: 0,
    show: true,
    onCancel: jest.fn(),
  };

  // When
  const {getByText} = render(
    <ModalInfo
      data={data.data}
      mode={data.mode}
      show={data.show}
      onCancel={data.onCancel}
    />,
  );

  fireEvent(getByText('Descripción'), 'onPress');

  // Then

  expect(
    getByText(
      '<ul><li>En caso de fallecimiento del titular de la Tarjeta Tricot Visa, los familiares heredan tanto los activos (bienes) como los pasivos (deudas). Esto incluye, entre otros, los créditos o deudas que mantenga el titular al momento del fallecimiento. Cualquier acreedor tiene derecho a cobrar la deuda a los herederos.</li>\r\n<li>Resulta muy aconsejable no dejar este tipo de problemas a los herederos y para ello se utiliza el seguro de desgravamen.</li>\r\n<li>El Seguro de  Desgravamen Full II permite proteger a la familia del cliente ante su fallecimiento, de modo que las deudas de la Tarjeta Tricot Visa puedan ser pagadas en su totalidad por la compañía aseguradora, si se mantiene al día con el pago de las primas, además tendrá cubierto el pago de su deuda ante la ocurrencia de un siniestro de las siguientes coberturas adicionales: Invalidez Total y Permanente 2/3 y Hospitalización.</li>\r\n\r\nDefinición Coberturas Adicionales:\r\n\r\n<li>Cobertura Invalidez Total y Permanente: cobertura del saldo insoluto de deuda del asegurado en la Tarjeta de Crédito Tricot Visa, ante la pérdida o disminución delas fuerzas físicas o intelectuales que sufra el asegurado de, al menos, 2/3 (dos tercios) de su capacidad de trabajo.</li>\r\n<li>Hospitalización: cobertura del saldo insoluto de deuda del asegurado en la Tarjeta de Crédito Tricot Visa, que haya estado hospitalizado a causa de accidente o enfermedad por 4 días o más, en un Establecimiento Hospitalario.</li></ul>',
    ),
  ).toBeTruthy();
});

test('press cancel btn', async () => {
  // Given
  const data = {
    data: mockData.insurances,
    mode: 0,
    show: true,
    onCancel: jest.fn(),
  };

  // When
  const {getByTestId} = render(
    <ModalInfo
      data={data.data}
      mode={data.mode}
      show={data.show}
      onCancel={data.onCancel}
    />,
  );

  fireEvent(getByTestId('cancelBtn'), 'onPress');

  // Then
  expect(data.onCancel).toHaveBeenCalledTimes(1);
});

test('press benefit tab', async () => {
  // Given
  const data = {
    data: mockData.insurances,
    mode: 0,
    show: true,
    onCancel: jest.fn(),
  };

  // When
  const {getByText} = render(
    <ModalInfo
      data={data.data}
      mode={data.mode}
      show={data.show}
      onCancel={data.onCancel}
    />,
  );

  fireEvent(getByText('Beneficios'), 'onPress');

  // Then
  expect(
    getByText(
      '<ul>\r\n<li>Asegurabilidad inmediata, desde el momento de firma de la propuesta.</li>\r\n<li>Facilidad de contratación, con cargo a la Tarjeta Tricot Visa.</li>\r\n<li>Tranquilidad para la familia y el asegurado.</li>\r\n<li>Sin deducibles ni carencias.</li>\r\n</ul>',
    ),
  ).toBeTruthy();
});

test('press coverages tab', async () => {
  // Given
  const data = {
    data: mockData.insurances,
    mode: 0,
    show: true,
    onCancel: jest.fn(),
  };

  // When
  const {getByText} = render(
    <ModalInfo
      data={data.data}
      mode={data.mode}
      show={data.show}
      onCancel={data.onCancel}
    />,
  );

  fireEvent(getByText('Coberturas'), 'onPress');

  // Then
  expect(
    getByText(
      '<ul>\r\n<li>Cubre el 100% del saldo insoluto de la Tarjeta Tricot Visa al fallecimiento del titular.</li>\r\n<li>Cubre el 100% del saldo insoluto de la Tarjeta Tricot Visa ante la ocurrencia de un siniestro de invalidez total y permanente 2/3 o de una hospitalización, cuando el asegurado haya estado hospitalizado a causa de accidente o enfermedad por 4 días o más.</li>\r\n<li>La cobertura de fallecimiento, pone término a la póliza.</li>\r\n<li>Un siniestro de las coberturas de invalidez total y permanente 2/3 o de hospitalización, extingue exclusivamente la cobertura siniestrada, manteniéndose el resto de las coberturas vigentes.</li>\r\n<li>La cobertura de hospitalización se podrá utilizar sólo una vez al año y en dos eventos durante la duración de la póliza.</li></ul>',
    ),
  ).toBeTruthy();
});
