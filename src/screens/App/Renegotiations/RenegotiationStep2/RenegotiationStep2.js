import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Text,
  StatusBar,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {Formik} from 'formik';
import * as Yup from 'yup';

import {
  useNavigation,
  useFocusEffect,
  useRoute,
} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import FormInput from 'components/Shared/FormInput/FormInput';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {getRutFormat} from 'utils/utils/getRutFormat';
import {getCrediCardNumberFormat} from 'utils/utils/creditCardNumberFormat';

import {setupPayment} from 'store/modules/renegotiations/renegotiations.actions';
import {generatePaymentToken} from 'utils/utils/generatePaymentToken';
import {getWebPaymentSite} from 'services/Shared/getWebPaymentSite';

import ServipagImage from 'assets/images/servipag.webp';
import WebpayImage from 'assets/images/webpay_plus.webp';

import CONFIG from 'utils/config';

const steps = 3;

const RenegotiationStep2Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const route = useRoute();

  const customer = useReduxSelector(state => state.customer.data);
  const beginning = useReduxSelector(state => state.renegotiation.beginning);
  const simulation = useReduxSelector(state => state.renegotiation.simulation);

  const initialValues = {
    opt0: true,
    opt1: true,
    opt2: false,
    email: customer.email,
    phoneNumber: customer.mobilePhoneNumber,
  };

  const FormSchema = Yup.object().shape({
    email: Yup.string()
      .email('emailFormat')
      .required('emailRequired')
      .nullable(),
    phoneNumber: Yup.string()
      .matches(/\d{9}$/, 'phoneFormat')
      .matches(/^9[4-9]/, 'phoneFormat')
      .typeError('phoneFormat')
      .min(9, 'phoneFormat')
      .max(9, 'phoneFormat')
      .required('phoneRequired')
      .nullable(),
  });

  const [userName, setUserName] = useState('');
  const [userRut, setUserRut] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [opt1, setOpt1] = useState(true);
  const [opt2, setOpt2] = useState(false);
  const [plan, setPlan] = useState({});
  const [creditCardNumber, setCreditCardNumber] = useState('');

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (route && route.params) {
      if (route.params.plan) {
        setPlan(route.params.plan);
      }
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});
      setCustomerData();
    }, []),
  );

  const setCustomerData = () => {
    if (customer != null) {
      const name = customer.name ? customer.name : '';
      const firstLastname = customer.firstLastname
        ? customer.firstLastname
        : '';
      const secondLastname = customer.secondLastname
        ? customer.secondLastname
        : '';
      const customerName = `${name} ${firstLastname} ${secondLastname}`;
      const customerRut = customer.identificationNumber
        ? customer.identificationNumber
        : '';

      setCreditCardNumber(customer.maskedCreditCardNumber);
      setUserName(customerName);
      setUserRut(customerRut);
      setUserEmail(customer.email);
      setUserPhone(customer.mobilePhoneNumber);
    }
  };

  const goToPage = (page, params) => {
    navigation.navigate(page, params);
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleSubmit = async () => {
    try {
      setShowLoader(true);
      console.log('enviando plan: ', plan);
      const data = {
        initialAmount: beginning.minimumInitialAmount,
        quotas: plan.quotas,
        quotaId: parseInt(plan.id),
        paymentAmount: beginning.minimumInitialAmount,
        discountAmount: beginning.otherDiscounts,
        planCode: plan.planCode,
        termCode: plan.termCode,
        deferralCode: plan.deferralCode,
        email: userEmail,
        phoneNumber: userPhone,
        operationType: 'RENEGOCIACION',
        customerName: userName,
        debtAmount: beginning.balance.totalDebt,
        refinancedAmount: simulation.response.financingAmount,
        rate: plan.tnm,
        quotaAmount: plan.quotaAmount,
        firstPaymentDate: plan.dueDate,
        eac: plan.cae,
        totalCost: plan.total,
      };
      const response = await dispatch(setupPayment(data)).unwrap();
      console.log(response);
      let url, method;
      if (opt1) {
        url = CONFIG.WEBPAYURL;
        method = 'webpay';
      } else if (opt2) {
        url = CONFIG.SERVIPAGURL;
        method = 'servipag';
      }
      let customerData = {
        name: userName,
        email: userEmail,
        duedate: data.firstPaymentDate,
      };
      const token = generatePaymentToken(customer.identificationNumber);
      const html = await getWebPaymentSite(
        url,
        userRut,
        simulation.initialAmount,
        method,
        customerData,
        token,
      );

      goToPage('PaymentRenegotiation', {html, token, method});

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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <HeaderDivider />
      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <View style={styles.stepperContainer}>
        <WithdrawalsStepper steps={steps} currentStep={2} />
      </View>

      <View style={[styles.infoHeader, styles.content]}>
        <Text style={styles.title}>{t('renegotiations.step2.label_0')}</Text>
        <View style={styles.headerName}>
          <View style={{flex: 1}}>
            <Text style={[styles.summary, styles.textmb]}>
              {t('renegotiations.step2.label_1')}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={[styles.summary, styles.textmb]} numberOfLines={1}>
              {userName}
            </Text>
          </View>
        </View>
        <View style={styles.header}>
          <View style={{flex: 1}}>
            <Text style={[styles.summary, styles.textmb]}>
              {t('renegotiations.step2.label_2')}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={[styles.summary, styles.textmb, {textAlign: 'right'}]}>
              {getRutFormat(userRut)}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.creditCardContainer}>
        {t('renegotiations.step2.label_5')}{' '}
        {getCrediCardNumberFormat(creditCardNumber)}
      </Text>

      <Formik
        initialValues={initialValues}
        validationSchema={FormSchema}
        validateOnMount={false}
        onSubmit={handleSubmit}>
        {({
          setFieldValue,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          _isValid,
        }) => (
          <View style={[styles.content, {flex: 1}]}>
            <ScrollView bounces={false} showsVerticalScrollIndicator={true}>
              {(customer.email === null || customer.email === '') && (
                <>
                  <Text style={styles.heading}>
                    {t('renegotiations.step2.email')}:
                  </Text>
                  <View>
                    <FormInput
                      name={`email`}
                      placeholder={t('renegotiations.step2.emailPlaceholder')}
                      value={values.email}
                      keyboardType={`email-address`}
                      onBlur={handleBlur('email')}
                      onChange={value => {
                        setFieldValue('email', value);
                        setUserEmail(value);
                      }}
                    />
                  </View>
                  {errors.email && touched.email ? (
                    <Text style={styles.textError}>
                      {t(`renegotiations.step2.${errors.email}`)}
                    </Text>
                  ) : null}
                </>
              )}

              {(customer.mobilePhoneNumber === null ||
                customer.mobilePhoneNumber === '') && (
                <>
                  <Text style={styles.heading}>
                    {t('renegotiations.step2.phone')}:
                  </Text>
                  <View>
                    <FormInput
                      name={`phoneNumber`}
                      placeholder={t('renegotiations.step2.phonePlaceholder')}
                      maxLength={9}
                      value={values.phoneNumber}
                      keyboardType={`numeric`}
                      onBlur={handleBlur('phoneNumber')}
                      onChange={value => {
                        setFieldValue('phoneNumber', value);
                        setUserPhone(value);
                      }}
                    />
                  </View>
                  {errors.phoneNumber && touched.phoneNumber ? (
                    <Text style={styles.textError}>
                      {t(`renegotiations.step2.${errors.phoneNumber}`)}
                    </Text>
                  ) : null}
                </>
              )}

              <View style={[styles.optionsContainer]}>
                <View style={styles.optionsRow}>
                  <Pressable
                    style={styles.checkContainer}
                    onPress={() => setFieldValue('opt0', true)}>
                    <Checkbox
                      active={values.opt0}
                      type={`round`}
                      onChange={() => setFieldValue('opt0', true)}
                    />
                    <View style={styles.summaryContainer}>
                      <Text style={styles.summary}>
                        {t('renegotiations.step2.label_3')}
                      </Text>
                    </View>
                  </Pressable>
                  <Text style={styles.headingAmount}>
                    {currencyFormat(simulation.initialAmount)}
                  </Text>
                </View>
              </View>

              <Text style={[styles.title, styles.paymentTitle]}>
                {t('renegotiations.step2.label_4')}
              </Text>

              <View style={styles.paymentOptions}>
                <Pressable
                  style={styles.paymentContainer}
                  onPress={() => {
                    setFieldValue('opt1', true);
                    setFieldValue('opt2', false);
                  }}>
                  <Checkbox
                    active={values.opt1}
                    type={`round`}
                    onChange={() => {
                      setFieldValue('opt1', true);
                      setOpt1(true);
                      setFieldValue('opt2', false);
                      setOpt2(false);
                    }}
                  />
                  <Image source={WebpayImage} style={styles.imagepay} />
                </Pressable>
                <Pressable
                  style={styles.paymentContainer}
                  onPress={() => {
                    setFieldValue('opt2', true);
                    setFieldValue('opt1', false);
                  }}>
                  <Checkbox
                    active={values.opt2}
                    type={`round`}
                    onChange={() => {
                      setFieldValue('opt2', true);
                      setOpt2(true);
                      setFieldValue('opt1', false);
                      setOpt1(false);
                    }}
                  />
                  <Image source={ServipagImage} style={styles.imagepay} />
                </Pressable>
              </View>
            </ScrollView>

            <View style={styles.button}>
              <Button
                onPress={handleSubmit}
                text={t('renegotiations.step2.btn_0')}
                variant={`primary`}
                state={CONFIG.BTNSTATE[0]}
              />
            </View>
          </View>
        )}
      </Formik>
    </SafeAreaView>
  );
};

export default RenegotiationStep2Screen;
