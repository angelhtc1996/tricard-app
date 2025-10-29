import React, {useState, useEffect, useLayoutEffect} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import ButtonOutline from 'components/Shared/Buttons/ButtonOutline/ButtonOutline';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import ModalGeneralInfo from 'components/Shared/ModalGeneralInfo/ModalGeneralInfo';
import GrantCondition from 'components/Shared/GrantCondition/GrantCondition';
import Summary from 'components/App/Screens/Withdrawals/Summary/Summary';
import Ecert from 'components/App/Screens/Withdrawals/Ecert/Ecert';

import {
  setupPaymentMethods,
  setupUpdateInsurances,
  setupWithdrawalsConfirmation,
  setupWithdrawalState,
  getRetryWithdrawal,
} from 'store/modules/withdrawal/withdrawal.actions';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';
import ModalOTP from 'components/App/Screens/Withdrawals/ModalOTP/ModalOTP';
import {requestWithdrawalOTP} from 'services/TRICOT/TRICOR083';

const steps = 4;

const BpmStep4Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const withdrawalData = useReduxSelector(state => state.withdrawal.data);
  const superMode = useReduxSelector(state => state.withdrawal.superMode);

  const token = useReduxSelector(state => state.authentication.token);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );
  const beginning = useReduxSelector(state => state.withdrawal.beginning);
  const customer = useReduxSelector(state => state.customer.data);

  const paymentMethods = useReduxSelector(
    state => state.withdrawal.paymentMethods,
  );

  const insurance0 = useReduxSelector(
    state => state.withdrawal.creditLifeInsurance,
  );
  const insurance1 = useReduxSelector(
    state => state.withdrawal.unemploymentInsurance,
  );
  const insurance2 = useReduxSelector(state => state.withdrawal.lifeInsurance);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const [bank, setBank] = useState('');
  const [bankId, setBankId] = useState('');
  const [accountType, setAccountType] = useState('');
  const [accountTypeId, setAccountTypeId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const [showModalGeneralInfo, setShowModalGeneralInfo] = useState(false);
  const [showEcert, setShowEcert] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [maskedPhone, setMaskedPhone] = useState('');

  useEffect(() => {
    if (withdrawalData != null) {
      setWithdrawalInfo();
    }
  }, [withdrawalData]);

  useEffect(() => {
    const setPaymentMethods = async () => {
      try {
        setShowLoader(true);
        await dispatch(setupPaymentMethods()).unwrap();
        setTimeout(() => {
          setShowLoader(false);
        }, 1000);
      } catch (error) {
        setShowLoader(false);
        handleError(error.message);
      }
    };
    setPaymentMethods();
  }, []);

  const handleError = error => {
    const parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      showAlertMessage(t(parseError[0]), t(parseError[1]));
    } else {
      showAlertMessage(t('error_title'), error);
    }
  };

  const requestOTP = async () => {
    try {
      setShowLoader(true);
      const params = {
        token,
        access_token,
        processId: beginning.processId,
        identificationNumber: customer.identificationNumber,
      };
      const response = await requestWithdrawalOTP(params, dispatch);
      setShowLoader(false);
      setMaskedPhone(response.maskedDestination);
      setModalVisible(true);
    } catch (error) {
      setShowLoader(false);
      handleError(error.message);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: (
        <HeaderTitle
          title={
            superMode ? t('withdrawals.superTitle') : t('withdrawals.title')
          }
        />
      ),
    });
  }, [navigation, superMode]);

  const setWithdrawalInfo = () => {
    const bpmAccountType = withdrawalData.bankInformation.accountType
      ? withdrawalData.bankInformation.accountType
      : '';
    const bpmAccountTypeId = withdrawalData.bankInformation.accountTypeId
      ? withdrawalData.bankInformation.accountTypeId
      : '';
    const bpmBank = withdrawalData.bankInformation.bank
      ? withdrawalData.bankInformation.bank
      : '';
    const bpmBankId = withdrawalData.bankInformation.bankId
      ? withdrawalData.bankInformation.bankId
      : '';
    const bpmAccountNumber = withdrawalData.bankInformation.accountNumber
      ? withdrawalData.bankInformation.accountNumber
      : '';
    const bpmEmail = withdrawalData.bankInformation.email;

    setAccountType(bpmAccountType);
    setAccountTypeId(bpmAccountTypeId);
    setBank(bpmBank);
    setBankId(bpmBankId);
    setAccountNumber(bpmAccountNumber);
    setEmail(bpmEmail);
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const goToSimulation = page => {
    navigation.reset({
      index: 0,
      routes: [{name: page}],
    });
  };

  const updateInsurances = async () => {
    if (insurance0 || insurance1 || insurance2) {
      try {
        await dispatch(
          setupUpdateInsurances({
            life: insurance2,
            credit: insurance0,
            unemployment: insurance1,
          }),
        ).unwrap();
      } catch (error) {
        handleError(error.message);
      }
    }
  };
  // TODO: Implementar reintento
  /*const retry = async processId => {
    try {
      setShowLoader(true);
      const params = {
        processId,
        bankId,
        accountType,
        accountNumber,
      };
      const response = await dispatch(getRetryWithdrawal(params)).unwrap();
      console.log('retry response', response);
      setShowLoader(false);

      if (superMode) {
        if (response.description === 'SUCCESS') {
          eCertResult(processId);
          return;
        }
      } else {
        if (response.description === 'SUCCESS') {
          updateInsurances();
          goToPage('BpmResult');
          return;
        }
      }

      if (response.isRetry) {
        retry(processId);
      } else {
        goToPage('BpmResult');
      }
    } catch (e) {
      setShowLoader(false);
      const parseError = e.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      }
    }
  };*/

  const confirm = async () => {
    if (validateArray(paymentMethods)) {
      setShowLoader(true);
      try {
        const response = await dispatch(
          setupWithdrawalsConfirmation(),
        ).unwrap();

        if (
          ['DEPOSIT_APPROVE_ONLINE', 'DEPOSIT_APPROVE_OFFLINE'].includes(
            response.statusDepTransaction,
          )
        ) {
          // Transacción OK
          await updateInsurances();
        }
        goToPage('BpmResult');
        setShowLoader(false);
        // TODO: Implementar reintento
        // if (response.isRetry) {
        //   retry(beginning.processId);
        // } else {
        //   updateInsurances();
        //   goToPage('BpmResult');
        // }
      } catch (error) {
        setShowLoader(false);
        handleError(error.message);
      }
    } else {
      showAlertMessage(
        t('withdrawals.error_title'),
        t('withdrawals.step4.error_0'),
      );
    }
  };

  const eCertResult = async processId => {
    try {
      setShowLoader(true);
      //065
      const result = await dispatch(setupWithdrawalState(processId)).unwrap();

      if (
        ['DEPOSIT_APPROVE_ONLINE', 'DEPOSIT_APPROVE_OFFLINE'].includes(
          result.statusCodeWithdrawal,
        )
      ) {
        // Transacción OK
        updateInsurances();
      }
      goToPage('BpmResult');

      // TODO: Implementar reintento
      // else if (
      //   ['DEPOSIT_RETRY_FAILED'].includes(result.statusCodeWithdrawal)
      // ) {
      //   // Reintento
      //   retry(processId);
      // }

      /*[
        'DEPOSIT_APPROVE_ONLINE', OK
        'DEPOSIT_APPROVE_OFFLINE', OK

        'DEPOSIT_FAILED', NO OK Al Final
        'WITHDRAWAL_CONFIRMATION_FAILED', NO OK Final
        'WITHDRAWAL_EXPIRED' NO OK Final

        'DEPOSIT_RETRY_FAILED', NO OK con opcion de reintento > 066

        isRetry > true o false
      ]*/
      setShowLoader(false);
    } catch (error) {
      setShowLoader(false);
      const parseError = error.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage('Error', error);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <HeaderDivider />

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <ModalOTP
        modalVisible={modalVisible}
        maskedPhone={maskedPhone}
        onSubmit={() => {
          setModalVisible(false);
          setTimeout(() => {
            superMode && !showEcert && setShowEcert(true);
            !superMode && confirm();
          }, 200);
        }}
        onClose={() => setModalVisible(false)}
        backHome={() => {
          setModalVisible(false);
          setTimeout(() => {
            navigation.reset({
              index: 0,
              routes: [{name: 'Home'}],
            });
          }, 400);
        }}
      />

      <ModalGeneralInfo
        title={'Condiciones de otorgamiento'}
        description={<GrantCondition />}
        show={showModalGeneralInfo}
        onCancel={() => setShowModalGeneralInfo(false)}
      />

      {showLoader && <Loader show={showLoader} />}

      {!showEcert && (
        <ScrollView
          style={{flex: 1}}
          bounces={false}
          showsVerticalScrollIndicator={true}>
          <View style={styles.stepperContainer}>
            <WithdrawalsStepper steps={steps} currentStep={4} />
          </View>

          <View style={styles.content}>
            <Summary />

            <View style={styles.row}>
              <Text style={styles.textRow}>
                <Text style={styles.summary}>
                  {t('withdrawals.step4.summary_5')}
                </Text>
                <Text style={styles.heading} testID={'accountType'}>
                  {' '}
                  {accountType}
                </Text>
              </Text>
              <Text style={styles.textRow}>
                <Text style={styles.summary}>
                  {t('withdrawals.step4.summary_6')}
                </Text>
                <Text style={styles.heading} testID={'accountNumber'}>
                  {' '}
                  {accountNumber}
                </Text>
              </Text>
              <Text style={styles.textRow}>
                <Text style={styles.summary}>
                  {t('withdrawals.step4.summary_7')}
                </Text>
                <Text style={styles.heading} testID={'bank'}>
                  {' '}
                  {bank}
                </Text>
              </Text>
              <Text style={styles.textRow}>
                <Text style={styles.summary}>
                  {t('withdrawals.step4.summary_8')}
                </Text>
                <Text style={styles.heading} testID={'customerEmail'}>
                  {' '}
                  {email}
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      )}

      {showEcert && (
        <Ecert
          testID="webview"
          accountNumber={accountNumber}
          accountTypeId={accountTypeId}
          bankId={bankId}
          onClose={process_id => {
            eCertResult(process_id);
            setShowEcert(false);
          }}
        />
      )}

      <View style={styles.button}>
        {!showEcert && (
          <View style={styles.checkBoxContainer}>
            <Checkbox
              testID={'term-condition'}
              type={'square'}
              active={agree}
              onChange={() => {
                setAgree(!agree);
              }}
            />
            <View style={styles.checkBoxTextContainer}>
              <Text
                style={[styles.summary, styles.ml]}
                onPress={() => setShowModalGeneralInfo(true)}>
                {t('withdrawals.step4.agree')}
              </Text>
            </View>
          </View>
        )}
        {superMode && !showEcert && (
          <Button
            testID={'requestOtpBtn'}
            onPress={() => requestOTP()}
            text={t('withdrawals.button_text_5')}
            variant={'primary'}
            state={agree ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
          />
        )}

        {!superMode && (
          <>
            <View style={styles.prevContainer}>
              <ButtonOutline
                onPress={() => goToSimulation('BpmStep1')}
                text={t('withdrawals.button_text_4')}
                variant={'primary'}
              />
            </View>
            <Button
              testID={'requestOtpBtn'}
              onPress={() => requestOTP()}
              text={t('withdrawals.button_text_5')}
              variant={'primary'}
              state={agree ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default BpmStep4Screen;
