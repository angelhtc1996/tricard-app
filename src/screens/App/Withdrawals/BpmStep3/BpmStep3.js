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
import ButtonOutline from 'components/Shared/Buttons/ButtonOutline/ButtonOutline';
import FormInput from 'components/Shared/FormInput/FormInput';
import CreditInfo from '../CreditInfo/CreditInfo';
import Dropdown from 'components/Shared/Dropdown/Dropdown';

import {getRutFormat} from 'utils/utils/getRutFormat';

import {
  setupAccountTypes,
  setupBanks,
} from 'store/modules/withdrawal/withdrawal.actions';
import {setwithdrawalData} from 'store/modules/withdrawal';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';
import Summary from 'components/App/Screens/Withdrawals/Summary/Summary';

const steps = 4;

const BpmStep3Screen = () => {
  const accountRef = useRef(null);
  const emailRef = useRef(null);

  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const customer = useReduxSelector(state => state.customer.data);

  const initialValues = {
    bank: null,
    accountType: null,
    accountNumber: null,
    email: customer.email,
  };

  const banks = useReduxSelector(state => state.withdrawal.banks);
  const accountTypes = useReduxSelector(state => state.withdrawal.accountTypes);
  const superMode = useReduxSelector(state => state.withdrawal.superMode);
  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const FormSchema = Yup.object().shape({
    bank: Yup.number().required('error_1').typeError('error_1'),
    accountType: Yup.string().required('error_2').typeError('error_2'),
    accountNumber: Yup.string()
      .required('error_3')
      .typeError('error_3')
      .max(20, 'error-size-account-number'),
    email: Yup.string()
      .email('emailFormat')
      .required('emailRequired')
      .nullable(),
  });

  useEffect(() => {
    setupData();
  }, []);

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

  const showAlertMessage = (titleText, summary) => {
    setAlertData({title: titleText, summary, show: true});
  };

  const setupData = async () => {
    setShowLoader(true);
    try {
      await dispatch(setupAccountTypes()).unwrap();
      await dispatch(setupBanks()).unwrap();
      setShowLoader(false);
    } catch (error) {
      setShowLoader(false);
      const parseError = error.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage(t('error_title'), error.message);
      }
    }
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const onSubmit = async values => {
    const {bank, accountType, accountNumber, email} = values;
    const bankName = banks.find(
      item => parseInt(item.value) === parseInt(bank),
    )['label'];

    const accountName = accountTypes.find(
      item => parseInt(item.value) === parseInt(accountType),
    )['label'];

    const payload = {
      bankInformation: {
        bankId: bank,
        bank: bankName,
        accountTypeId: accountType,
        accountType: accountName,
        accountNumber,
        email,
      },
    };
    await dispatch(setwithdrawalData(payload));
    goToPage('BpmStep4');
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

      {showLoader && <Loader show={showLoader} />}

      <View style={styles.stepperContainer}>
        <WithdrawalsStepper steps={steps} currentStep={3} />
      </View>

      <View style={styles.content}>
        <Summary />

        <Text style={styles.summary}>
          Ingresa los datos de la cuenta destino
        </Text>

        <Formik
          initialValues={initialValues}
          validationSchema={FormSchema}
          validateOnMount={false}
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
            <View style={{flex: 1}}>
              <ScrollView>
                <View style={styles.formContent}>
                  <Text style={styles.heading}>
                    {t('withdrawals.step3.deposit-rut')}
                  </Text>

                  <Text style={styles.identifierNumber}>
                    {getRutFormat(customer.identificationNumber)}
                  </Text>

                  <Text style={styles.heading}>
                    {t('withdrawals.step3.option1')}:
                  </Text>
                  <Dropdown
                    testID={'bank'}
                    title={t('withdrawals.step3.option1ModalTitle')}
                    summary={t('withdrawals.step3.option1ModalSummary')}
                    values={banks}
                    onBlur={handleBlur('bank')}
                    onSelected={index => {
                      if (validateArray(banks)) {
                        if (banks[index] && banks[index].value) {
                          setFieldValue('bank', banks[index].value);
                        }
                      }
                    }}
                  />

                  {errors.bank && touched.bank ? (
                    <Text style={styles.textError}>
                      {t(`withdrawals.step3.${errors.bank}`)}
                    </Text>
                  ) : null}

                  <Text style={styles.heading}>
                    {t('withdrawals.step3.option2')}:
                  </Text>
                  <Dropdown
                    testID={'accountType'}
                    title={t('withdrawals.step3.option2ModalTitle')}
                    summary={t('withdrawals.step3.option2ModalSummary')}
                    values={accountTypes}
                    onBlur={handleBlur('accountType')}
                    onSelected={index => {
                      if (validateArray(accountTypes)) {
                        if (accountTypes[index] && accountTypes[index].value) {
                          setFieldValue(
                            'accountType',
                            accountTypes[index].value,
                          );
                        }
                      }
                    }}
                  />

                  {errors.accountType && touched.accountType ? (
                    <Text style={styles.textError}>
                      {t(`withdrawals.step3.${errors.accountType}`)}
                    </Text>
                  ) : null}

                  <Text style={styles.heading}>
                    {t('withdrawals.step3.option3')}:
                  </Text>
                  <View>
                    <FormInput
                      ref={accountRef}
                      name={`amount`}
                      placeholder={t('withdrawals.step3.option3Placeholder')}
                      value={values.amount}
                      keyboardType={`number-pad`}
                      maxLength={20}
                      onBlur={handleBlur('accountNumber')}
                      onChange={value => setFieldValue('accountNumber', value)}
                      type={'account'}
                    />
                  </View>
                  {errors.accountNumber && touched.accountNumber ? (
                    <Text style={styles.textError}>
                      {t(`withdrawals.step3.${errors.accountNumber}`)}
                    </Text>
                  ) : null}

                  {(customer.email === null || customer.email === '') && (
                    <>
                      <Text style={styles.heading}>
                        {t('withdrawals.step3.email')}:
                      </Text>
                      <View>
                        <FormInput
                          ref={emailRef}
                          name={`email`}
                          placeholder={t('withdrawals.step3.emailPlaceholder')}
                          value={values.email}
                          keyboardType={`email-address`}
                          onBlur={handleBlur('email')}
                          onChange={value => setFieldValue('email', value)}
                        />
                      </View>
                      {errors.email && touched.email ? (
                        <Text style={styles.textError}>
                          {t(`withdrawals.step3.${errors.email}`)}
                        </Text>
                      ) : null}
                    </>
                  )}
                </View>
              </ScrollView>
              <View style={styles.button}>
                <View style={styles.prevContainer}>
                  <ButtonOutline
                    onPress={() => goToPage('BpmStep2')}
                    text={t('withdrawals.step3.back-button')}
                    variant={`primary`}
                  />
                </View>

                <Button
                  onPress={handleSubmit}
                  text={t('withdrawals.button_text_1')}
                  variant={`primary`}
                  state={isValid ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
                />
                <CreditInfo />
              </View>
            </View>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
};

export default BpmStep3Screen;
