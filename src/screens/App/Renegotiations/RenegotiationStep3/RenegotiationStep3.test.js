import React from 'react';
import {waitFor, render} from 'utils/test/setup';
import RenegotiationStep3 from './RenegotiationStep3';

import * as Api079 from 'services/TRICOT/TRICOR079';
import * as Api082 from 'services/TRICOT/TRICOR082';
import * as genToken from 'utils/utils/generateRequestToken';

genToken.generateRequestToken = jest.fn();
Api079.renegotiationsBeginning = jest.fn();
Api082.renegotiationsConfirmation = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {
        gateway: {
          name: 'WEBPAY',
          paymentTransactionId: 'TRI20220606171510',
        },
      },
    }),
  };
});

test('Called Tricor82 success', async () => {
  // Given
  genToken.generateRequestToken.mockReturnValue('RENEGWEB20220606171510');
  Api082.renegotiationsConfirmation.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
    renegoticationCode: 'ABC123',
  });

  // When
  render(<RenegotiationStep3 />);

  // Then
  const data = {
    gateway: {
      name: 'WEBPAY',
      paymentTransactionId: 'TRI20220606171510',
    },
    token: 'RENEGWEB20220606171510',
  };
  await waitFor(() => {
    expect(Api082.renegotiationsConfirmation).toHaveBeenCalledTimes(1);
    expect(Api082.renegotiationsConfirmation).toHaveBeenCalledWith(
      expect.objectContaining(data),
      expect.anything(),
      expect.anything(),
      expect.anything(),
    );
  });
});

test('Called Tricor82 error', async () => {
  // Given
  genToken.generateRequestToken.mockReturnValue('RENEGWEB20220606171510');
  Api082.renegotiationsConfirmation.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
    renegoticationCode: 'ABC123',
  });

  // When
  render(<RenegotiationStep3 />);

  // Then
  await waitFor(() => {
    const data = {
      gateway: {
        name: 'WEBPAY',
        paymentTransactionId: 'TRI20220606171510',
      },
      token: 'RENEGWEB20220606171510',
    };
    expect(Api082.renegotiationsConfirmation).toHaveBeenCalledTimes(1);
    expect(Api082.renegotiationsConfirmation).toHaveBeenCalledWith(
      expect.objectContaining(data),
      expect.anything(),
      expect.anything(),
      expect.anything(),
    );
    /*
      TODO:
        - Resultado esperado segun datos de simulacion en caso exitoso
        - Resultado esperado segun error en confirmacion
    */
  });
});
