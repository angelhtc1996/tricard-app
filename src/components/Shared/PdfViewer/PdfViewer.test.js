import React from 'react';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import PdfViewer from './PdfViewer';
import {open} from 'react-native-share';
import * as download from 'utils/utils/downloadFileAsBlob';

download.downloadFileAsBlob = jest.fn();
// Share.open = jest.fn();

jest.mock('react-native-share', () => {
  return {
    open: jest.fn(),
  };
});

test('render base64 and close modal', () => {
  // Given
  const props = {
    data: 'bGlnaHQgd29yay4=',
    onClose: jest.fn(),
    sendEmail: true,
    shareWhatsapp: true,
  };
  // When
  const {getByText, getByTestId} = render(
    <PdfViewer
      data={props.data}
      onClose={props.onClose}
      sendEmail={props.sendEmail}
      shareMail={props.sendEmail}
      shareWhatsapp={props.shareWhatsapp}
    />,
  );

  fireEvent(getByTestId('onCloseBtn'), 'onPress');

  // Then
  expect(props.onClose).toHaveBeenCalledTimes(1);
  expect(getByText('Compartir')).toBeTruthy();
  expect(getByText('Comprobante por correo')).toBeTruthy();
});

test('render base64 and share document', () => {
  // Given
  const props = {
    data: 'bGlnaHQgd29yay4=',
    onClose: jest.fn(),
    sendEmail: true,
    shareWhatsapp: true,
  };
  // When
  const {getByText, getByTestId} = render(
    <PdfViewer
      data={props.data}
      onClose={props.onClose}
      sendEmail={props.sendEmail}
      shareMail={props.sendEmail}
      shareWhatsapp={props.shareWhatsapp}
    />,
  );

  fireEvent(getByTestId('wspBtn'), 'onPress');

  // Then
  expect(open).toHaveBeenCalledTimes(1);
  expect(open).toHaveBeenCalledWith({
    title: 'Compartir documento',
    failOnCancel: false,
    url: 'data:application/pdf;base64,bGlnaHQgd29yay4=',
  });
});

/*test('render url and share document', () => {
  // Given
  const props = {
    data: 'http://tricot.cl/doc.pdf',
    onClose: jest.fn(),
    sendEmail: true,
    shareWhatsapp: true,
  };
  download.downloadFileAsBlob.mockResolvedValue('fileasblob');
  // When
  const {getByText, getByTestId} = render(
    <PdfViewer
      data={props.data}
      onClose={props.onClose}
      sendEmail={props.sendEmail}
      shareMail={props.sendEmail}
      shareWhatsapp={props.shareWhatsapp}
    />,
  );

  fireEvent(getByTestId('wspBtn'), 'onPress');

  // Then
  // waitFor(() => {
  expect(Share.open).toHaveBeenCalledTimes(12);
  expect(download.downloadFileAsBlob).toHaveBeenCalledTimes(1);
  expect(Share.open).toHaveBeenCalledWith({
    title: 'Compartir documento',
    failOnCancel: false,
    url: 'data:application/pdf;base64,fileasblob',
  });
  // });
});*/
