import React from 'react';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import {downloadFileAsBlob} from 'utils/utils/downloadFileAsBlob';

import PdfItem from './PdfItem';

import * as Api0010 from 'services/TRICOT/TRICOR010';
import mockData from 'utils/test/data';
Api0010.getCustomerDocumentDetail = jest.fn();

jest.mock('utils/utils/downloadFileAsBlob', () => {
  return {
    downloadFileAsBlob: jest.fn(),
  };
});

test('call service TRICOR010', () => {
  // Given
  Api0010.getCustomerDocumentDetail.mockResolvedValue(mockData.TRICOR010);
  const props = {
    mode: 1,
    item: {
      description: 'D001',
      monthName: 'Agosto',
      year: '2022',
      electronicCode: '1234',
      date: '30-08-2022',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, queryByText, getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );

  fireEvent(getByTestId('getDocumentBtn'), 'onPress');
  // Then
  expect(getByText('D001')).toBeTruthy();
  expect(queryByText('Agosto 2022')).toBe(null);
  expect(props.onLoading).toHaveBeenCalled();
  waitFor(() => {
    expect(Api0010.getCustomerDocumentDetail).toHaveBeenCalledTimes(1);
    expect(props.onDocument).toHaveBeenCalled();
    expect(props.onDocument).toHaveBeenWith(mockData.TRICOR010);
  });
});

test('call download', () => {
  // Given
  Api0010.getCustomerDocumentDetail.mockResolvedValue(mockData.TRICOR010);
  const props = {
    mode: 1,
    item: {
      description: null,
      monthName: 'Agosto',
      year: '2022',
      electronicCode: '1234',
      date: '30-08-2022',
      documentUrl: 'https://iconexchile.cl/folio=19476575',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, queryByText, getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );

  fireEvent(getByTestId('getDocumentBtn'), 'onPress');
  // Then
  expect(queryByText('D001')).toBe(null);
  expect(getByText('Agosto 2022')).toBeTruthy();
  expect(props.onLoading).toHaveBeenCalled();
  waitFor(() => {
    expect(Api0010.getCustomerDocumentDetail).toHaveBeenCalledTimes(0);
    expect(props.onDocument).toHaveBeenCalled();
    expect(downloadFileAsBlob).toHaveBeenCalled();
  });
});

test('display type', () => {
  // Given
  const props = {
    mode: 1,
    item: {
      description: null,
      monthName: null,
      year: null,
      type: 'CONTRATO',
      electronicCode: '1234',
      date: '30-08-2022',
      documentUrl: 'https://iconexchile.cl/folio=19476575',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, queryByText, getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );
  // Then
  expect(queryByText('D001')).toBe(null);
  expect(queryByText('Agosto 2022')).toBe(null);
  expect(getByText('CONTRATO')).toBeTruthy();
});

test('get error TRICOR010', () => {
  // Given
  Api0010.getCustomerDocumentDetail.mockRejectedValue('Error');
  const props = {
    mode: 1,
    item: {
      description: null,
      monthName: 'Agosto',
      year: '2022',
      electronicCode: '1234',
      date: '30-08-2022',
      documentUrl: 'https://iconexchile.cl/folio=19476575',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );

  fireEvent(getByTestId('getDocumentBtn'), 'onPress');
  // Then
  expect(props.onLoading).toHaveBeenCalled();
  waitFor(() => {
    expect(Api0010.getCustomerDocumentDetail).toHaveBeenCalledTimes(1);
    expect(props.onError).toHaveBeenCalled();
  });
});

test('get data error', () => {
  // Given
  const props = {
    mode: 1,
    item: {
      description: 'D002',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );

  fireEvent(getByTestId('getDocumentBtn'), 'onPress');
  // Then
  expect(props.onError).toHaveBeenCalled();
});

test('get error from download', () => {
  // Given
  downloadFileAsBlob.mockRejectedValue('Error');
  const props = {
    mode: 1,
    item: {
      description: null,
      monthName: 'Agosto',
      year: '2022',
      electronicCode: '1234',
      date: '30-08-2022',
      documentUrl: 'https://iconexchile.cl/folio=19476575',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, queryByText, getByTestId} = render(
    <PdfItem
      mode={props.mode}
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      onLoading={props.onLoading}
    />,
  );

  fireEvent(getByTestId('getDocumentBtn'), 'onPress');
  // Then
  expect(props.onLoading).toHaveBeenCalled();
  waitFor(() => {
    expect(downloadFileAsBlob).toHaveBeenCalled();
    expect(props.onError).toHaveBeenCalled();
  });
});
