import React from 'react';
import {fireEvent, render, waitFor} from 'utils/test/setup';
import * as TRICOR056 from 'services/TRICOT/TRICOR056';
import * as WPInsurance from 'services/WP/getInsurances';
import RenegotiationModalDetail from './RenegotiationModalDetail';
import mockData from 'utils/test/data';

TRICOR056.getInsurances = jest.fn();
WPInsurance.getInsurance = jest.fn();

test('render modal call insurances endpoints', async () => {
  // Given

  TRICOR056.getInsurances.mockResolvedValue(mockData.TRICOR056);
  WPInsurance.getInsurance.mockResolvedValue(mockData.insurances);

  const props = {
    onAction: jest.fn(),
    onCancel: jest.fn(),
  };
  // When
  const {getByTestId} = render(
    <RenegotiationModalDetail
      show={true}
      data={{
        data: {
          id: '35290234',
          planCode: 12,
          planName: '1 - CONVENIO DE PAGO CASTIGO',
          quotas: 2,
          quotaAmount: 182526,
          total: 365052,
          rate: 2,
          cae: 1.47,
          termCode: 2,
          deferralCode: 1,
          deferralName: '1 - SIN DIFERIMIENTO  |  1.47',
          dueDate: '2021-07-05',
          tnm: 0,
        },
        index: 1,
      }}
      onAction={props.onAction}
      onCancel={props.onCancel}
    />,
  );

  fireEvent(getByTestId('cancelBtn'), 'onPress');
  // Then
  expect(props.onCancel).toHaveBeenCalledTimes(1);
  expect(TRICOR056.getInsurances).toHaveBeenCalledTimes(1);
  await waitFor(() => {
    expect(WPInsurance.getInsurance).toHaveBeenCalledTimes(1);
  });
});
