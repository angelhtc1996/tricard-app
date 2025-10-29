import React, {useEffect, useState, useRef} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {Formik} from 'formik';
import * as Yup from 'yup';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import FormInput from 'components/Shared/FormInput/FormInput';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import ButtonInfo from 'components/Shared/Buttons/ButtonInfo/ButtonInfo';
import ModalInfo from 'components/Shared/ModalInfo/ModalInfo';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {validateArray} from 'utils/utils/validateArray';
import {removeCurrencyFormat} from 'utils/utils/removeCurrencyFormat';

import {setupInsurances} from 'store/modules/withdrawal/withdrawal.actions';

import {setupSimulation} from 'store/modules/renegotiations/renegotiations.actions';

import {getInsurance} from 'services/WP/getInsurances';

import CONFIG from 'utils/config';

const paymentOptions = [{value: 1, label: 'Próxima facturación'}];

const initialValues = {
  amount: null,
  quota: 4,
  deferral: 1,
};

const steps = 2;

const RenegotiationSimulation1Screen = () => {
  const amountRef = useRef(null);

  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const beginning = useReduxSelector(state => state.renegotiation.beginning);

  const insurances = useReduxSelector(state => state.withdrawal.insurances);

  const [useCreditLifeInsurance, setUseCreditLifeInsurance] = useState(false);
  const [useLifeInsurance, setUseLifeInsurance] = useState(false);
  const [useUnemploymentInsurance, setUseUnemploymentInsurance] =
    useState(false);

  const [insuranceInfo, setInsuranceInfo] = useState(null);
  const [insuranceIndex, setInsuranceIndex] = useState(0);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const [maxAmount, setMaxAmount] = useState(0);
  const [quotasOptions, setQuotasOptions] = useState([]);
  const [creditLifeInsurance, setCreditLifeInsurance] = useState(true);
  const [lifeInsurance, setLifeInsurance] = useState(false);
  const [unemploymentInsurance, setUnemploymentInsurance] = useState(false);

  const [showModalInfo, setShowModalInfo] = useState(false);

  const FormSchema = Yup.object().shape({
    amount: Yup.number()
      .typeError(t('renegotiations.simulation1.error-required-amount'))
      .required(t('renegotiations.simulation1.error-required-amount'))
      .max(
        maxAmount,
        `${t('renegotiations.simulation1.error-max-amount')} ${currencyFormat(
          maxAmount,
        )}`,
      )
      .min(5000, t('renegotiations.simulation1.error-min-amount')),
    quota: Yup.string()
      .typeError(t('renegotiations.simulation1.error-required-quota'))
      .required(t('renegotiations.simulation1.error-required-quota')),
    deferral: Yup.number()
      .typeError(t('renegotiations.simulation1.error-required-deferral'))
      .required(t('renegotiations.simulation1.error-required-deferral')),
  });

  useEffect(() => {
    const setInsurance = async () => {
      try {
        await dispatch(setupInsurances()).unwrap();
        loadInsuranceInformation();
      } catch (error) {
        const parseError = error.message.split(':');
        if (parseError && parseError[0] && parseError[1]) {
          showAlertMessage(t(parseError[0]), t(parseError[1]));
        } else {
          showAlertMessage('Error', error.message);
        }
      }
    };
    setInsurance();
  }, []);

  useEffect(() => {
    if (
      insurances != null &&
      insurances.code != null &&
      insurances.code === 0 &&
      insurances.insurances != null
    ) {
      const life =
        insurances.insurances.lifeInsuranceAvailable != null
          ? insurances.insurances.lifeInsuranceAvailable
          : false;
      const credit =
        insurances.insurances.creditLifeInsuranceAvailable != null
          ? insurances.insurances.creditLifeInsuranceAvailable
          : false;
      const unemployment =
        insurances.insurances.unemploymentInsuranceAvailable != null
          ? insurances.insurances.unemploymentInsuranceAvailable
          : false;

      setLifeInsurance(life);
      setCreditLifeInsurance(credit);
      setUnemploymentInsurance(unemployment);
    }
  }, [insurances]);

  useEffect(() => {
    setQuotasDropOptions();
  }, []);

  useEffect(() => {
    if (beginning && beginning.balance.totalDebt) {
      setMaxAmount(beginning.balance.totalDebt);
    }
  }, [beginning]);

  const setQuotasDropOptions = () => {
    if (Array.isArray(quotasOptions) && quotasOptions.length === 0) {
      let array = [];
      for (let index = 3; index < 24; index++) {
        array.push({value: index + 1, label: `${index + 1}`});
      }
      setQuotasOptions(array);
    }
  };

  const loadInsuranceInformation = async () => {
    try {
      const response = await getInsurance();
      if (validateArray(response)) {
        setInsuranceInfo(response);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const validateAmount = (value, setFieldValue) => {
    if (value) {
      const amountValue = removeCurrencyFormat(value);
      const number = Number(amountValue);
      setFieldValue('amount', number.toString().substring(0, 7));
    }
  };

  const onSubmit = async values => {
    const {amount, quota, deferral} = values;

    const amountValue = Number(amount);
    try {
      setShowLoader(true);
      const params = {
        initialAmount: amountValue,
        quotas: quota,
        quotaId: 0,
        insuranceAccepted: useCreditLifeInsurance,
      };

      const response = await dispatch(setupSimulation(params)).unwrap();

      if (response) {
        goToPage('RenegotiationSimulation2', {deferral});
      }
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      if (e.message) {
        showAlertMessage('Error', e.message);
      } else {
        const parseError = e.split(':');
        if (parseError && parseError[0] && parseError[1]) {
          showAlertMessage(t(parseError[0]), t(parseError[1]));
        }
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

      {showLoader && <Loader show={showLoader} />}

      <ModalInfo
        data={insuranceInfo}
        mode={insuranceIndex}
        show={showModalInfo}
        onCancel={() => setShowModalInfo(false)}
      />

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ScrollView
          style={{flex: 1}}
          bounces={false}
          showsVerticalScrollIndicator={true}>
          <View style={styles.stepperContainer}>
            <WithdrawalsStepper steps={steps} currentStep={1} />
          </View>

          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.summary}>
                {t('renegotiations.simulation1.label_1')}
              </Text>
              <Text style={[styles.headingAmount, styles.ml]}>
                {currencyFormat(
                  beginning && beginning.balance.totalDebt
                    ? beginning.balance.totalDebt
                    : 0,
                )}
              </Text>
            </View>

            <Formik
              initialValues={initialValues}
              validationSchema={FormSchema}
              onSubmit={onSubmit}>
              {({
                setFieldValue,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                isValid,
              }) => (
                <View style={styles.formContent}>
                  <Text style={styles.heading}>
                    {t('renegotiations.simulation1.label_2')}
                  </Text>
                  <FormInput
                    ref={amountRef}
                    name={'amount'}
                    placeholder="Ingrese pie"
                    value={values.amount}
                    keyboardType={'number-pad'}
                    maxLength={10}
                    maxDigits={7}
                    type={'currency'}
                    onChange={value => validateAmount(value, setFieldValue)}
                    onBlur={handleBlur('amount')}
                  />

                  {errors.amount && touched.amount ? (
                    <Text style={styles.textError}>{errors.amount}</Text>
                  ) : null}

                  <Text style={styles.heading}>
                    {t('renegotiations.simulation1.label_3')}
                  </Text>
                  <Dropdown
                    testID="deferral"
                    title={t('renegotiations.simulation1.label_10')}
                    summary={t('renegotiations.simulation1.label_11')}
                    values={paymentOptions}
                    defaultIndexValue={initialValues.deferral}
                    onSelected={index => {
                      setFieldValue('deferral', paymentOptions[index].value);
                    }}
                  />

                  {errors.deferral && touched.deferral ? (
                    <Text style={styles.textError}>{errors.deferral}</Text>
                  ) : null}

                  <Text style={styles.heading}>
                    {t('renegotiations.simulation1.label_4')}
                  </Text>
                  <Dropdown
                    testID="quota"
                    title={t('renegotiations.simulation1.label_12')}
                    summary={t('renegotiations.simulation1.label_13')}
                    values={quotasOptions}
                    defaultIndexValue={initialValues.quota}
                    onSelected={index => {
                      if (
                        validateArray(quotasOptions) &&
                        quotasOptions[index] &&
                        quotasOptions[index].value
                      ) {
                        setFieldValue('quota', quotasOptions[index].value);
                      }
                    }}
                  />

                  {errors.quota && touched.quota ? (
                    <Text style={styles.textError}>{errors.quota}</Text>
                  ) : null}

                  {(creditLifeInsurance ||
                    unemploymentInsurance ||
                    lifeInsurance) && (
                    <Text style={styles.heading}>
                      {t('renegotiations.simulation1.label_5')}
                    </Text>
                  )}

                  {creditLifeInsurance && (
                    <View style={styles.insuranceContainer}>
                      <View style={styles.insuranceRow}>
                        <Checkbox
                          type={'square'}
                          active={useCreditLifeInsurance}
                          onChange={() => {
                            setInsuranceIndex(0);
                            setUseCreditLifeInsurance(!useCreditLifeInsurance);
                          }}
                        />
                        <Text style={[styles.summary, styles.ml]}>
                          {t('renegotiations.simulation1.label_6')}
                        </Text>
                      </View>

                      <View style={styles.insuranceRow}>
                        <ButtonInfo
                          onPress={() => setShowModalInfo(true)}
                          showLabel={true}
                        />
                      </View>
                    </View>
                  )}

                  {unemploymentInsurance && (
                    <View style={styles.insuranceContainer}>
                      <View style={styles.insuranceRow}>
                        <Checkbox
                          type={'square'}
                          active={useUnemploymentInsurance}
                          onChange={() => {
                            setInsuranceIndex(1);
                            setUseUnemploymentInsurance(
                              !useUnemploymentInsurance,
                            );
                          }}
                        />
                        <Text style={[styles.summary, styles.ml]}>
                          {t('renegotiations.simulation1.label_7')}
                        </Text>
                      </View>

                      <View style={styles.insuranceRow}>
                        <ButtonInfo
                          onPress={() => setShowModalInfo(true)}
                          showLabel={true}
                        />
                      </View>
                    </View>
                  )}

                  {lifeInsurance && (
                    <View style={styles.insuranceContainer}>
                      <View style={styles.insuranceRow}>
                        <Checkbox
                          type={'square'}
                          active={useLifeInsurance}
                          onChange={() => {
                            setInsuranceIndex(2);
                            setUseLifeInsurance(!useLifeInsurance);
                          }}
                        />
                        <Text style={[styles.summary, styles.ml]}>
                          {t('renegotiations.simulation1.label_8')}
                        </Text>
                      </View>

                      <View style={styles.insuranceRow}>
                        <ButtonInfo
                          onPress={() => setShowModalInfo(true)}
                          showLabel={true}
                        />
                      </View>
                    </View>
                  )}

                  <View style={styles.button}>
                    <Button
                      onPress={handleSubmit}
                      text={t('renegotiations.simulation1.btn_0')}
                      variant={'primary'}
                      state={isValid ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
                    />
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default RenegotiationSimulation1Screen;
