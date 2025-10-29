import React, {useState, useEffect} from 'react';
import {useReduxSelector} from 'store';

import WebView from 'react-native-webview';
import Loader from 'components/Shared/Loader/Loader';
import moment from 'moment';
import CONFIG from 'utils/config';

const Ecert = props => {
  // Datos bancarios mediante props

  //Datos de usuario
  const customer = useReduxSelector(state => state.customer.data);
  const {rut} = useReduxSelector(state => state.authentication.credentials);
  // Datos de simulacion de credito
  const simulation = useReduxSelector(state => state.withdrawal.simulation);
  const withdrawalData = useReduxSelector(state => state.withdrawal.data);
  const paymentMethods = useReduxSelector(
    state => state.withdrawal.paymentMethods,
  );
  const beginning = useReduxSelector(state => state.withdrawal.beginning);

  const [contentHtml, setContentHtml] = useState('');
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (withdrawalData != null) {
      setForm();
    }
  }, [withdrawalData]);

  const navigationStateChange = state => {
    console.log('Estado eCert>>>>', state);

    if (state != null && state.url.includes('/admin/super-avance/')) {
      let url = state.url.slice(0, -1);
      let url_splited = url.split('/');
      const process_id = url_splited[url_splited.length - 1];
      console.log('process id>>>> ', process_id);
      props.onClose(process_id);
    }
  };

  const getConfirmValues = () => {
    const name = customer.name ? customer.name : '';

    return {
      identificationNumber: rut,
      recordId: withdrawalData.plan.id,
      amount: simulation.amount,
      payeeName: name,
      paymentTypeId: paymentMethods[0].value,
      bankId: props.bankId,
      accountTypeId: props.accountTypeId,
      accountNumber: props.accountNumber,
      quotaAmount: withdrawalData.plan.quotaAmount,
      quotas: simulation.quota,
      date: moment().format('YYYY-MM-DD'),
      firstPaymentDate: withdrawalData.plan.dueDate,
      totalCost: withdrawalData.plan.total,
      processId: beginning.processId,
      email: withdrawalData.bankInformation.email,
    };
  };

  const setForm = () => {
    const confirmValues = getConfirmValues();
    setContentHtml(
      `<form id="eCertForm" action="${
        CONFIG.ECERTURL
      }" method="POST" "Content-Type"="application/x-www-form-urlencoded">
        <input name="process_id" style="display: none" value='${
          beginning.processId
        }'>
        <input name="secondaryData" style="display: none" value=${JSON.stringify(
          confirmValues,
        )} /> 
      </form>
      <script>
        document.getElementById("eCertForm").submit()
      </script>
      </html>`,
    );
  };

  return (
    <>
      {showLoader && <Loader show={showLoader} />}
      <WebView
        testID="webview"
        source={{html: contentHtml}}
        onNavigationStateChange={navigationStateChange}
        scalesPageToFit={false}
        onLoad={() => setShowLoader(false)}
        onLoadStart={() => setShowLoader(true)}
      />
    </>
  );
};

export default Ecert;
