import React from 'react';
import {fireEvent, render} from 'utils/test/setup';
import FooterShare from './FooterShare';

test('display all options and tap every one', () => {
  // Given
  const props = {
    onWhatsapp: jest.fn(),
    onMail: jest.fn(),
    shareWhatsapp: true,
    shareMail: true,
  };
  // When
  const {getByText, getByTestId} = render(
    <FooterShare
      onWhatsapp={props.onWhatsapp}
      onMail={props.onMail}
      shareWhatsapp={true}
      shareMail={true}
    />,
  );
  const wspBtn = getByTestId('wspBtn');
  const emailBtn = getByTestId('emailBtn');
  fireEvent(wspBtn, 'onPress');
  fireEvent(emailBtn, 'onPress');
  // Then
  expect(getByText('Compartir')).toBeTruthy();
  expect(getByText('Comprobante por correo')).toBeTruthy();
  expect(props.onWhatsapp).toHaveBeenCalledTimes(1);
  expect(props.onMail).toHaveBeenCalledTimes(1);
});
