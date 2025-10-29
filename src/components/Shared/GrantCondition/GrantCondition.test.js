import React from 'react';
import GrantCondition from './GrantCondition';
import {render} from 'utils/test/setup';

test('render component', async () => {
  // Given

  // When
  const {getByText} = render(<GrantCondition />);

  // Then
  expect(
    getByText(
      'Otorgamiento sujeto a políticas crediticias vigentes y a la verificación y confirmación de los antecedentes de cada cliente.',
    ),
  ).toBeTruthy();

  expect(
    getByText(
      'Declaro conocer y aceptar los cobros por administración, mantención y/o comisión por avance en favor de Tricard S.A. por el uso de la tarjeta Tricot Visa, cuyo detalle consta en el contrato firmado con Tricard S.A. como emisor de la tarjeta.',
    ),
  ).toBeTruthy();

  expect(
    getByText(
      'Declaro conformidad de condiciones y autorizo la transferencia del monto del avance solicitado a la cuenta bancaria declarada y el cargo a mi Tarjeta de Crédito.',
    ),
  ).toBeTruthy();

  expect(
    getByText(
      'El monto solicitado será rebajado inmediatamente desde el cupo disponible, desde que se confirma finalización de la transacción. Transacción afecta al impuesto DL 3475 que será facturada en el siguiente o subsiguiente estado de cuenta.​ Los intereses generados se comenzarán a devengar a contar de la fecha de autorización del avance.',
    ),
  ).toBeTruthy();

  expect(
    getByText(
      'Transacción realizada a través de sitio privado con uso de clave secreta. Crédito otorgado por Tricard S.A.',
    ),
  ).toBeTruthy();
});
