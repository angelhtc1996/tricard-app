import React from 'react';
import {fireEvent, waitFor, store, render} from 'utils/test/setup';
import RenegotiationStep1 from './RenegotiationStep1';

import * as Api079 from 'services/TRICOT/TRICOR079';
import * as Api080 from 'services/TRICOT/TRICOR080';
import * as insuranceApi from 'services/WP/getInsurances';
import mockData from 'utils/test/data';

Api079.renegotiationsBeginning = jest.fn();
Api080.renegotiationsSimulation = jest.fn();
insuranceApi.getInsurance = jest.fn();

const mockedNavigate = jest.fn();
const mockedBackNavigate = jest.fn();
const mockedResetNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockedNavigate,
      goBack: mockedBackNavigate,
      reset: mockedResetNavigate,
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      getParent: jest.fn(() => ({
        setOptions: jest.fn(),
      })),
    }),
    useNavigationState: jest.fn(),
    useRoute: () => ({
      params: {},
    }),
  };
});

/*test('Get error from tricor079 > Display no option message', async () => {
  // Given
  Api079.renegotiationsBeginning.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );

  // When
  const {getByText} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    expect(Api079.renegotiationsBeginning).toHaveBeenCalledTimes(1);
    // expect(
    //   getByText('No dispones de opciones para reordenar tu deuda.'),
    // ).toBeTruthy();
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});*/

test('Get success from tricor079 > Display options', async () => {
  // Given
  Api079.renegotiationsBeginning.mockResolvedValue(mockData.TRICOR079);

  // When
  const {getByTestId} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    const total = getByTestId('total');
    const pie = getByTestId('pie');
    const amount = getByTestId('amount');

    expect(Api079.renegotiationsBeginning).toHaveBeenCalledTimes(1);
    expect(total).toHaveTextContent('$469.222');
    expect(pie).toHaveTextContent('$5.000');
    expect(amount).toHaveTextContent('$132.000');

    expect(getByTestId('renegotiationCard-1.total')).toHaveTextContent(
      '$365.052',
    );
    expect(getByTestId('renegotiationCard-1.amount')).toHaveTextContent(
      '$182.526',
    );
    expect(getByTestId('renegotiationCard-1.quota')).toHaveTextContent('2');

    expect(getByTestId('renegotiationCard-2.total')).toHaveTextContent(
      '$93.272',
    );
    expect(getByTestId('renegotiationCard-2.amount')).toHaveTextContent(
      '$23.318',
    );
    expect(getByTestId('renegotiationCard-2.quota')).toHaveTextContent('4');

    expect(getByTestId('renegotiationCard-3.total')).toHaveTextContent(
      '$94.548',
    );
    expect(getByTestId('renegotiationCard-3.amount')).toHaveTextContent(
      '$15.758',
    );
    expect(getByTestId('renegotiationCard-3.quota')).toHaveTextContent('6');
  });
});

test('Get success from tricor079 without suggestedPaymentPlans > Display options using paymentPlans order by quota number', async () => {
  // Given
  let data = {...mockData.TRICOR079};
  data.suggestedPaymentPlans = [];
  Api079.renegotiationsBeginning.mockResolvedValue(data);
  // When
  const {getByTestId} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    const total = getByTestId('total');
    const pie = getByTestId('pie');
    const amount = getByTestId('amount');

    expect(Api079.renegotiationsBeginning).toHaveBeenCalledTimes(1);
    expect(total).toHaveTextContent('$469.222');
    expect(pie).toHaveTextContent('$5.000');
    expect(amount).toHaveTextContent('$132.000');
    // Option 1
    expect(getByTestId('renegotiationCard-1.total')).toHaveTextContent(
      '$365.052',
    );
    expect(getByTestId('renegotiationCard-1.amount')).toHaveTextContent(
      '$72.042',
    );
    expect(getByTestId('renegotiationCard-1.quota')).toHaveTextContent('6');

    // Option 2
    expect(getByTestId('renegotiationCard-2.total')).toHaveTextContent(
      '$365.050',
    );
    expect(getByTestId('renegotiationCard-2.amount')).toHaveTextContent(
      '$79.610',
    );
    expect(getByTestId('renegotiationCard-2.quota')).toHaveTextContent('5');

    // Option 3
    expect(getByTestId('renegotiationCard-3.total')).toHaveTextContent(
      '$338.660',
    );
    expect(getByTestId('renegotiationCard-3.amount')).toHaveTextContent(
      '$84.665',
    );
    expect(getByTestId('renegotiationCard-3.quota')).toHaveTextContent('4');
  });
});

test('Get error from simulation endpoint', async () => {
  // Given
  let data = {...mockData.TRICOR079};
  data.suggestedPaymentPlans = [];
  Api079.renegotiationsBeginning.mockResolvedValue(data);
  Api080.renegotiationsSimulation.mockRejectedValue(
    'api.500_error_title:api.500_error_message',
  );
  // When
  const {getByTestId, getByText} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    fireEvent(getByTestId('renegotiationCard-1.btn'), 'onPress');
    fireEvent(getByTestId('term'), 'onPress');
    fireEvent(getByTestId('renegBtn-1'), 'onPress');
    // expect(Api080.renegotiationsSimulation).toHaveBeenCalledTimes(1);
  });

  await waitFor(() => {
    expect(
      getByText(
        'Lo sentimos! Hemos tenido un error al tratar de procesar tu solicitud, por favor inténtalo nuevamente más tarde.',
      ),
    ).toBeTruthy();
  });
});

test('Get success from simulation endpoint', async () => {
  // Given
  let data = {...mockData.TRICOR079};
  data.suggestedPaymentPlans = [];
  Api079.renegotiationsBeginning.mockResolvedValue(data);
  Api080.renegotiationsSimulation.mockResolvedValue(mockData.TRICOR080);
  // When
  const {getByTestId, getByText} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    fireEvent(getByTestId('renegotiationCard-1.btn'), 'onPress');
    fireEvent(getByTestId('term'), 'onPress');
    fireEvent(getByTestId('renegBtn-1'), 'onPress');
    // expect(Api080.renegotiationsSimulation).toHaveBeenCalledTimes(1);
  });

  await waitFor(() => {
    expect(mockedNavigate).toHaveBeenCalledWith('RenegotiationStep2', {
      plan: {
        cae: 1.47,
        deferralCode: 1,
        deferralName: '1 - SIN DIFERIMIENTO  |  1.47',
        dueDate: '2021-07-05',
        id: '35290238',
        planCode: 12,
        planName: '1 - CONVENIO DE PAGO CASTIGO',
        quotaAmount: 72042,
        quotas: 6,
        rate: 6,
        termCode: 6,
        tnm: 0,
        total: 365052,
      },
    });
  });
});

test('Select option from paymentPlans', async () => {
  // Given
  let data = {...mockData.TRICOR079};
  data.suggestedPaymentPlans = [];
  Api079.renegotiationsBeginning.mockResolvedValue(data);
  // When
  const {getByTestId} = render(<RenegotiationStep1 />);

  // Then
  await waitFor(() => {
    fireEvent(getByTestId('renegotiationCardOption-2'), 'onPress');
  });
  await waitFor(() => {
    expect(getByTestId('renegModalDetailTotalDebt')).toHaveTextContent(
      '$469.222',
    );
    expect(
      getByTestId('renegModalDetailMinimumInitialAmount'),
    ).toHaveTextContent('$5.000');
    expect(getByTestId('renegModalDetailFinancingAmount')).toHaveTextContent(
      '$132.000',
    );
    expect(getByTestId('renegModalDetailDeferralName')).toHaveTextContent(
      'SIN DIFERIMIENTO',
    );
    expect(getByTestId('renegModalDetailQuotas')).toHaveTextContent('5');
    expect(getByTestId('renegModalDetailQuotaAmount')).toHaveTextContent(
      '$79.610',
    );
    expect(getByTestId('renegModalDetailTnm')).toHaveTextContent('-- %');
    expect(getByTestId('renegModalDetailCae')).toHaveTextContent('1,47%');
    expect(getByTestId('renegModalDetailTotal')).toHaveTextContent('$365.050');
    fireEvent(getByTestId('term'), 'onPress');
  });

  await waitFor(() => {
    fireEvent(getByTestId('renegBtn-2'), 'onPress');
    expect(Api080.renegotiationsSimulation).toHaveBeenCalledTimes(1);
  });
  await waitFor(() => {
    const data = {
      initialAmount: 5000,
      quotas: 5,
      quotaId: 35290237,
      insuranceAccepted: false,
    };
    expect(Api080.renegotiationsSimulation).toHaveBeenCalledWith(
      expect.objectContaining(data),
      expect.anything(),
      expect.anything(),
    );
  });
});
