import React from 'react';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import TicketItem from './TicketItem';

import * as TRICOR059 from 'services/TRICOT/TRICOR059';
import mockData from 'utils/test/data';
TRICOR059.getFolioDocument = jest.fn();

test('display data and get null document content', () => {
  // Given
  TRICOR059.getFolioDocument.mockResolvedValue(mockData.TRICOR059.document);
  const props = {
    item: {
      processDate: '2022-08-10',
      totalAmount: 10000,
      branchDescription: 'description branch',
      folio: 'FOL1234',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    setFolio: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, getByTestId} = render(
    <TicketItem
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      setFolio={props.setFolio}
      onLoading={props.onLoading}
    />,
  );

  const getPDFBtn = getByTestId('getPDF');
  fireEvent(getPDFBtn, 'onPress');

  // Then
  expect(getByText('10/08/2022')).toBeTruthy();
  expect(getByText('$10.000')).toBeTruthy();
  expect(getByText('description branch')).toBeTruthy();
  expect(getByText('FOL1234')).toBeTruthy();

  waitFor(() => {
    expect(TRICOR059.getFolioDocument).toHaveBeenCalledTimes(1);
    expect(props.onLoading).toHaveBeenCalledTimes(2);
    expect(props.setFolio).toHaveBeenCalledTimes(0);
    expect(props.onDocument).toHaveBeenCalledTimes(0);
    expect(props.onError).toHaveBeenCalledTimes(2);
  });
});

test('display data and get valid document content', () => {
  // Given
  let document = {...mockData.TRICOR059.document};
  document.content = 'asdf124';
  TRICOR059.getFolioDocument.mockResolvedValue(document);
  const props = {
    item: {
      processDate: '2022-08-10',
      totalAmount: 10000,
      branchDescription: 'description branch',
      folio: 'FOL1234',
    },
    onDocument: jest.fn(),
    onError: jest.fn(),
    setFolio: jest.fn(),
    onLoading: jest.fn(),
  };
  // When
  const {getByText, getByTestId} = render(
    <TicketItem
      item={props.item}
      onDocument={props.onDocument}
      onError={props.onError}
      setFolio={props.setFolio}
      onLoading={props.onLoading}
    />,
  );

  const getPDFBtn = getByTestId('getPDF');
  fireEvent(getPDFBtn, 'onPress');

  // Then
  expect(getByText('10/08/2022')).toBeTruthy();
  expect(getByText('$10.000')).toBeTruthy();
  expect(getByText('description branch')).toBeTruthy();
  expect(getByText('FOL1234')).toBeTruthy();

  waitFor(() => {
    expect(TRICOR059.getFolioDocument).toHaveBeenCalledTimes(1);
    expect(props.onLoading).toHaveBeenCalledTimes(2);
    expect(props.setFolio).toHaveBeenCalledTimes(1);
    expect(props.onDocument).toHaveBeenCalledTimes(1);
    expect(props.onError).toHaveBeenCalledTimes(0);
  });
});
