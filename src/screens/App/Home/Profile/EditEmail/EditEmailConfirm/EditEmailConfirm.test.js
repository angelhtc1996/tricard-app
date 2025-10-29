import React from 'react';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import * as TRICOR016 from 'services/TRICOT/TRICOR016';
import * as TRICOR053 from 'services/TRICOT/TRICOR053';
import EditEmailConfirm from './EditEmailConfirm';
import mockData from 'utils/test/data';

TRICOR053.updateContactabilityData = jest.fn();
TRICOR016.getCurrentCustomer = jest.fn();

test('call update endpoint', async () => {
  // Given
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  TRICOR053.updateContactabilityData.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByText, getByTestId} = render(<EditEmailConfirm />);

  const codeInput = getByTestId('code');
  const btn = getByText('Confirmar');
  fireEvent(codeInput, 'onChange', '456790');
  fireEvent(btn, 'onPress');
  // Then
  await waitFor(() => {
    expect(TRICOR053.updateContactabilityData).toHaveBeenCalledTimes(1);
    expect(
      getByText('Tu correo electrónico fue actualizado con éxito.'),
    ).toBeTruthy();
  });
});

test('get error at update endpoint', async () => {
  //
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  TRICOR053.updateContactabilityData.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByText, getByTestId} = render(<EditEmailConfirm />);

  const codeInput = getByTestId('code');
  const btn = getByText('Confirmar');
  fireEvent(codeInput, 'onChange', '456790');
  fireEvent(btn, 'onPress');
  // Then
  await waitFor(() => {
    expect(
      getByText(
        'No se ha podido actualizar tu correo electrónico. Por favor inténtalo más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('not call update endpoint', async () => {
  // Given
  TRICOR016.getCurrentCustomer.mockResolvedValue(mockData.TRICOR016);
  TRICOR053.updateContactabilityData.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });
  // When
  const {getByText, getByTestId} = render(<EditEmailConfirm />);

  const codeInput = getByTestId('code');
  const btn = getByText('Confirmar');
  fireEvent(codeInput, 'onChange', '1234');
  fireEvent(btn, 'onPress');
  // Then
  await waitFor(() => {
    expect(TRICOR053.updateContactabilityData).toHaveBeenCalledTimes(0);
  });
});
