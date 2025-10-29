import React, {useState, useEffect, useRef, useLayoutEffect} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {Formik} from 'formik';
import * as Yup from 'yup';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import FormInput from 'components/Shared/FormInput/FormInput';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import ButtonInfo from 'components/Shared/Buttons/ButtonInfo/ButtonInfo';
import ModalInfo from 'components/Shared/ModalInfo/ModalInfo';
import CreditInfo from '../CreditInfo/CreditInfo';
import NoOptions from 'components/Shared/NoOptions/NoOptions';

import {
  setupInsurances,
  setupWithdrawalBeginning,
  setupWithdrawalsSimulation,
} from 'store/modules/withdrawal/withdrawal.actions';
import {
  setCreditLifeInsuranceValue,
  setLifeInsuranceValue,
  setUnemploymentInsuranceValue,
} from 'store/modules/withdrawal';

import {getInsurance} from 'services/WP/getInsurances';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {validateArray} from 'utils/utils/validateArray';
import {removeCurrencyFormat} from 'utils/utils/removeCurrencyFormat';

import CONFIG from 'utils/config';

const steps = 4;

const paymentOptions = [{value: 1, label: 'Próxima facturación'}];

const initialValues = {
  amount: null,
  quota: 4,
  deferral: 1,
};

const BpmStep1Screen = () => {
  const amountRef = useRef(null);

  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const beginning = useReduxSelector(state => state.withdrawal.beginning);
  const insurances = useReduxSelector(state => state.withdrawal.insurances);
  const superMode = useReduxSelector(state => state.withdrawal.superMode);

  const insurance0 = useReduxSelector(
    state => state.withdrawal.creditLifeInsurance,
  );
  const insurance1 = useReduxSelector(
    state => state.withdrawal.unemploymentInsurance,
  );
  const insurance2 = useReduxSelector(state => state.withdrawal.lifeInsurance);

  const [insuranceInfo, setInsuranceInfo] = useState(null);
  const [insuranceIndex, setInsuranceIndex] = useState(0);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [maxAmount, setMaxAmount] = useState(null);
  const [quotasOptions, setQuotasOptions] = useState([]);
  const [creditLifeInsurance, setCreditLifeInsurance] = useState(false);
  const [lifeInsurance, setLifeInsurance] = useState(false);
  const [unemploymentInsurance, setUnemploymentInsurance] = useState(false);

  const [showModalInfo, setShowModalInfo] = useState(false);

  let validateMaxAmount, errorMessageAmount;
  if (superMode) {
    validateMaxAmount = maxAmount >= 1000000 ? 1000000 : maxAmount;
    errorMessageAmount = maxAmount >= 1000000 ? 'error_5' : 'error_1';
  } else {
    validateMaxAmount = maxAmount >= 900000 ? 900000 : maxAmount;
    errorMessageAmount = maxAmount >= 900000 ? 'error_4' : 'error_1';
  }

  const FormSchema = Yup.object().shape({
    amount: Yup.number()
      .typeError('error_0')
      .required('error_0')
      .max(validateMaxAmount, errorMessageAmount)
      .min(superMode ? 200000 : 1000, superMode ? 'error_3' : 'error_2'),
    quota: Yup.string().required('input_required'),
    deferral: Yup.number()
      .typeError('input_required')
      .required('input_required'),
  });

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

  useEffect(() => {
    if (beginning != null && beginning.amount != null) {
      setMaxAmount(beginning.amount);
    }
  }, [beginning]);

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
    setupInitialData();
    setQuotasDropOptions();
    if (amountRef && amountRef.current && amountRef.current.clearInput) {
      amountRef.current.clearInput();
    }
  }, []);

  const setupInitialData = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupWithdrawalBeginning()).unwrap();
      setShowLoader(false);
    } catch (error) {
      setShowLoader(false);
      let message = '';
      console.log(error);
      const parseError = error.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        message = t(parseError[1]);
      } else {
        message = error;
      }
      navigation.navigate('NoWithdrawals', {message});
    }

    try {
      setShowLoader(true);
      await dispatch(setupInsurances()).unwrap();
      setShowLoader(false);
      loadInsuranceInformation();
    } catch (error) {
      setShowLoader(false);
      const parseError = error.message.split(':');
      setHasError(true);
      if (parseError && parseError[0] && parseError[1]) {
        setErrorMessage(t(parseError[1]));
      } else {
        setErrorMessage(error);
      }
    }
  };

  const loadInsuranceInformation = async () => {
    try {
      const response = await getInsurance();
      if (validateArray(response)) {
        // console.log(JSON.stringify(response))
        setInsuranceInfo(response);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const setQuotasDropOptions = () => {
    if (Array.isArray(quotasOptions) && quotasOptions.length === 0) {
      let array = [];
      for (let index = 3; index < 24; index++) {
        array.push({value: index + 1, label: `${index + 1}`});
      }
      setQuotasOptions(array);
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const validateAmount = (value, setFieldValue) => {
    const amountValue = removeCurrencyFormat(value);
    const number = Number(amountValue).toString().substring(0, 7);
    setFieldValue('amount', number);
  };

  const getButtonActionState = isValid => {
    if (maxAmount != null && isValid) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const onSubmit = async values => {
    const {amount, quota, deferral} = values;
    const amountValue = Number(amount);
    setShowLoader(true);
    const params = {
      amount: amountValue,
      quota,
      deferral,
    };

    try {
      const response = await dispatch(
        setupWithdrawalsSimulation(params),
      ).unwrap();

      if (response != null) {
        setShowLoader(false);
        let plan = response.paymentPlans.find(
          item => item.quotas === quota && item.deferralCode === deferral,
        );

        if (plan) {
          goToPage('BpmStep2');
        } else {
          showAlertMessage(
            t('withdrawals.error_title'),
            t('withdrawals.step1.plan-not-found'),
          );
        }
      }
    } catch (e) {
      setShowLoader(false);
      const parseError = e.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage(t('error_title'), e.message);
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

      {hasError && (
        <View style={styles.noOptionContainer}>
          <NoOptions text={errorMessage} />
        </View>
      )}
      {!hasError && (
        <>
          <HeaderDivider />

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

          {showLoader && <Loader show={showLoader} />}

          <View style={styles.stepperContainer}>
            <WithdrawalsStepper steps={steps} currentStep={1} />
          </View>

          <View style={styles.content}>
            <Text style={styles.limitContainer}>
              <Text style={styles.summary}>
                {superMode
                  ? t('withdrawals.step1.superOption1')
                  : t('withdrawals.step1.option1')}{' '}
              </Text>
              {maxAmount != null && (
                <Text testID="maxAmount" style={styles.headingAmount}>
                  {currencyFormat(maxAmount)}
                </Text>
              )}
            </Text>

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
                  <ScrollView>
                    <View>
                      <Text style={styles.heading}>
                        {t('withdrawals.step1.option2')}
                      </Text>
                      <FormInput
                        ref={amountRef}
                        name={'amount'}
                        placeholder={t('withdrawals.step1.option2Placeholder')}
                        value={values.amount}
                        keyboardType={'number-pad'}
                        maxLength={10}
                        maxDigits={7}
                        type={'currency'}
                        onChange={value => {
                          validateAmount(value, setFieldValue);
                        }}
                        onBlur={handleBlur('amount')}
                      />

                      {errors.amount && touched.amount ? (
                        <Text style={styles.textError}>
                          {t(`withdrawals.step1.${errors.amount}`)}
                        </Text>
                      ) : null}

                      <Text style={styles.heading}>
                        {t('withdrawals.step1.option3')}
                      </Text>
                      <Dropdown
                        testID={'quota'}
                        title={t('withdrawals.step1.option3ModalTitle')}
                        summary={t('withdrawals.step1.option3ModalSummary')}
                        values={quotasOptions}
                        defaultIndexValue={initialValues.quota}
                        onSelected={index => {
                          if (validateArray(quotasOptions)) {
                            if (
                              quotasOptions[index] &&
                              quotasOptions[index].value
                            ) {
                              setFieldValue(
                                'quota',
                                quotasOptions[index].value,
                              );
                            }
                          }
                        }}
                      />
                      {errors.quota && touched.quota ? (
                        <Text style={styles.textError}>
                          {t(`withdrawals.step1.${errors.quota}`)}
                        </Text>
                      ) : null}
                      <Text style={styles.heading}>
                        {t('withdrawals.step1.option4')}
                      </Text>
                      <Dropdown
                        testID={'deferral'}
                        title={t('withdrawals.step1.option4ModalTitle')}
                        summary={t('withdrawals.step1.option4ModalSummary')}
                        values={paymentOptions}
                        defaultIndexValue={initialValues.deferral}
                        onSelected={index => {
                          setFieldValue(
                            'deferral',
                            paymentOptions[index].value,
                          );
                        }}
                      />
                      {errors.deferral && touched.deferral ? (
                        <Text style={styles.textError}>
                          {t(`withdrawals.step1.${errors.deferral}`)}
                        </Text>
                      ) : null}

                      {(creditLifeInsurance ||
                        unemploymentInsurance ||
                        lifeInsurance) && (
                        <Text style={styles.heading}>
                          {t('withdrawals.step1.option5')}
                        </Text>
                      )}
                      {creditLifeInsurance && (
                        <View style={styles.insuranceContainer}>
                          <View style={styles.insuranceRow}>
                            <Checkbox
                              type={'square'}
                              active={insurance0}
                              onChange={() => {
                                setInsuranceIndex(0);
                                dispatch(
                                  setCreditLifeInsuranceValue(!insurance0),
                                );
                              }}
                            />
                            <Text style={[styles.summary, styles.ml]}>
                              {t('withdrawals.step1.insurance0')}
                            </Text>
                          </View>

                          <View style={styles.insuranceRow}>
                            <ButtonInfo
                              onPress={() => {
                                setInsuranceIndex(0);
                                setShowModalInfo(true);
                              }}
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
                              active={insurance1}
                              onChange={() => {
                                setInsuranceIndex(1);
                                dispatch(
                                  setUnemploymentInsuranceValue(!insurance1),
                                );
                              }}
                            />
                            <Text style={[styles.summary, styles.ml]}>
                              {t('withdrawals.step1.insurance1')}
                            </Text>
                          </View>

                          <View style={styles.insuranceRow}>
                            <ButtonInfo
                              onPress={() => {
                                setInsuranceIndex(1);
                                setShowModalInfo(true);
                              }}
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
                              active={insurance2}
                              onChange={() => {
                                setInsuranceIndex(2);
                                dispatch(setLifeInsuranceValue(!insurance2));
                              }}
                            />
                            <Text style={[styles.summary, styles.ml]}>
                              {t('withdrawals.step1.insurance2')}
                            </Text>
                          </View>

                          <View style={styles.insuranceRow}>
                            <ButtonInfo
                              onPress={() => {
                                setInsuranceIndex(2);
                                setShowModalInfo(true);
                              }}
                              showLabel={true}
                            />
                          </View>
                        </View>
                      )}
                    </View>
                  </ScrollView>
                  <View style={styles.button}>
                    <Button
                      onPress={handleSubmit}
                      text={t('withdrawals.button_text_0')}
                      variant={'primary'}
                      state={getButtonActionState(isValid)}
                    />
                    <CreditInfo />
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default BpmStep1Screen;
