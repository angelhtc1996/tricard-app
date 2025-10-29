import React from 'react';
import {render, fireEvent, waitFor} from 'utils/test/setup';
import RecoverPassword from './RecoverPassword';

import * as ApiOauth from 'services/TRICOT/OAUTH2';
import * as Api002 from 'services/TRICOT/TRICOR002';
import * as Api003 from 'services/TRICOT/TRICOR003';

ApiOauth.getAccessToken = jest.fn();
Api002.getPasswordRecoverInfo = jest.fn();
Api003.generateSecurityCode = jest.fn();

test('Recover password valid rut', async () => {
  // Given
  ApiOauth.getAccessToken.mockResolvedValue({
    token_type: 'bearer',
    access_token: 'mtWr0B1pU1AA3Z8wtxMdqAE1mcMsYNTi',
    expires_in: 7200,
  });
  Api003.generateSecurityCode.mockResolvedValue({
    code: 0,
    description: 'SUCCESS',
  });

  Api002.getPasswordRecoverInfo.mockResolvedValue({
    rut: '66271196',
    response: {
      code: 0,
      description: 'SUCCESS',
      maskedPhone: 'XXXX0100',
      maskedEmail: 'asdxxx@***.com',
      token: '2ae4b57d-5974-42e9-9ad5-48256324ba1a',
    },
  });

  // When
  const {getByPlaceholderText, getByText, getByTestId} = render(
    <RecoverPassword />,
  );

  const inputElem = getByPlaceholderText('Escribe tu RUT');
  const submitElem = getByText('Recuperar Contraseña');
  const recapElem = getByTestId('recaptcha');
  const recapElem2 = getByTestId('recaptcha2');

  fireEvent(inputElem, 'onChange', {nativeEvent: {text: '66271196'}});
  fireEvent(recapElem, 'onMessage', {nativeEvent: {data: 'recapMock'}});
  fireEvent.press(submitElem);

  fireEvent(recapElem2, 'onMessage', {nativeEvent: {data: 'recapMock2'}});

  // Then
  await waitFor(() => {
    expect(Api002.getPasswordRecoverInfo).toHaveBeenCalledTimes(1);
    expect(Api003.generateSecurityCode).toHaveBeenCalledTimes(1);
  });
});

test('Try recover password with invalid rut', async () => {
  // Given

  // When
  const {getByPlaceholderText, getByText} = render(<RecoverPassword />);

  const inputElem = getByPlaceholderText('Escribe tu RUT');
  const submitElem = getByText('Recuperar Contraseña');

  fireEvent(inputElem, 'onChange', {nativeEvent: {text: '162418336'}});
  fireEvent.press(submitElem);

  // Then
  await waitFor(() => {
    expect(Api002.getPasswordRecoverInfo).toHaveBeenCalledTimes(0);
    expect(Api003.generateSecurityCode).toHaveBeenCalledTimes(0);
    expect(getByText('Rut inválido')).toBeTruthy();
  });
});

test('rut not found', async () => {
  //Given
  ApiOauth.getAccessToken.mockResolvedValue({
    token_type: 'bearer',
    access_token: 'mtWr0B1pU1AA3Z8wtxMdqAE1mcMsYNTi',
    expires_in: 7200,
  });
  Api002.getPasswordRecoverInfo.mockRejectedValue(
    'services_errors.common_title_error:services_errors.customer_not_found',
  );

  // When
  const {getByPlaceholderText, getByText, getByTestId} = render(
    <RecoverPassword />,
  );

  const inputElem = getByPlaceholderText('Escribe tu RUT');
  const submitElem = getByText('Recuperar Contraseña');
  const recapElem = getByTestId('recaptcha');
  // const recapElem2 = getByTestId('recaptcha2');

  fireEvent(inputElem, 'onChange', {nativeEvent: {text: '162418335'}});
  fireEvent(recapElem, 'onMessage', {nativeEvent: {data: 'recapMock'}});
  fireEvent.press(submitElem);

  // Then
  await waitFor(() => {
    expect(Api002.getPasswordRecoverInfo).toHaveBeenCalledTimes(1);
    expect(Api003.generateSecurityCode).toHaveBeenCalledTimes(0);
    expect(
      getByText('Cliente no encontrado con el RUT ingresado'),
    ).toBeTruthy();
  });
});
