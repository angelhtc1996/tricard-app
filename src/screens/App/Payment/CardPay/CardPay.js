import React, {useEffect, useState, useRef, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Text,
  StatusBar,
  Pressable,
  Image,
  NativeModules,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {SafeAreaView} from 'react-native-safe-area-context';
import {
  useNavigation,
  useFocusEffect,
  useNavigationState,
} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Button from 'components/Shared/Buttons/Button/Button';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import FormInput from 'components/Shared/FormInput/FormInput';
import PaymentModalDetail from 'components/App/Screens/Payment/PaymentModalDetail/PaymentModalDetail';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {getRutFormat} from 'utils/utils/getRutFormat';
import {dateFormat} from 'utils/utils/dateFormat';

import {
  setupPayments,
  setupBalance,
} from 'store/modules/customer/customer.actions';

import InfoIcon from 'assets/images/info-insurance.webp';

import VALUES from 'utils/values';

const {ISReactModule} = NativeModules;

const CardPayScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  let inputRef = useRef();

  const dispatch = useReduxDispatch();

  const navigationIndex = useNavigationState(state => state.index);

  const customer = useReduxSelector(state => state.customer.data);
  const balance = useReduxSelector(state => state.customer.balance);

  const [alertData, setAlertData] = useState(null);

  const [userName, setUserName] = useState('');
  const [userRut, setUserRut] = useState('');
  const [balanceAmount, setBalanceAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [balanceMinimalAmount, setBalanceMinimalAmount] = useState(0);
  const [minimalAmount, setMinimalAmount] = useState(0);
  const [balanceDueDate, setBalanceDueDate] = useState('');
  const [realBalance, setRealBalance] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);

  const [opt0, setOpt0] = useState(false);
  const [opt1, setOpt1] = useState(false);
  const [opt2, setOpt2] = useState(false);
  const [opt3, setOpt3] = useState(false);

  const [showDetail, setShowDetail] = useState(false);

  const [amount, setAmount] = useState(0);
  const [amountInput, setAmountInput] = useState('');

  const handleError = error => {
    const parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      showAlertMessage(t(parseError[0]), t(parseError[1]));
    } else {
      showAlertMessage(t('error_title'), error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});

      setCustomerData();
      async function fetchData() {
        try {
          await dispatch(setupBalance()).unwrap();
          await dispatch(setupPayments(1)).unwrap();
        } catch (error) {
          handleError(error.message);
        }
      }

      fetchData();
    }, [navigationIndex]),
  );

  useEffect(() => {
    ISReactModule.trackAction('App - Mis Pagos');
  }, []);

  useEffect(() => {
    setBalance();
  }, [balance]);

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
      setUserName(customerName);
      setUserRut(customerRut);
    }
  };

  const setBalance = () => {
    if (balance != null) {
      const customerAmount = balance.balance.accountStatement.amount
        ? balance.balance.accountStatement.amount
        : 0;
      const accountMinimalAmount = balance.balance.accountStatement
        .minimalAmount
        ? balance.balance.accountStatement.minimalAmount
        : 0;
      const accountBalanceMinimalAmount = balance.balance.accountStatement
        .balance
        ? balance.balance.accountStatement.balance
        : 0;
      const dueDate = balance.balance.accountStatement.paymentDayLimit
        ? balance.balance.accountStatement.paymentDayLimit
        : '';
      const CustomerRealBalance = balance.balance.accountStatement.realBalance
        ? balance.balance.accountStatement.realBalance
        : 0;
      const customerTotaldebt = balance.balance.accountStatement.totalDebt;

      const accountTotalPayments = balance.balance.accountStatement.payments;

      setBalanceAmount(parseInt(customerAmount));
      setMinimalAmount(parseInt(accountMinimalAmount));
      setBalanceMinimalAmount(parseInt(accountBalanceMinimalAmount));
      setBalanceDueDate(dueDate);
      setRealBalance(CustomerRealBalance);
      setTotalAmount(customerTotaldebt);
      setTotalPayments(accountTotalPayments);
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

  const next = () => {
    if (!opt0 && !opt1 && !opt2 && !opt3) {
      showAlertMessage(VALUES.CARD_PAY_TITLE_1, VALUES.CARD_PAY_ERROR_1);
      return;
    }

    if (amount <= 0) {
      showAlertMessage(VALUES.CARD_PAY_TITLE_2, VALUES.CARD_PAY_ERROR_2);
      return;
    }

    if (amount > totalAmount) {
      showAlertMessage(VALUES.CARD_PAY_TITLE_2, VALUES.CARD_PAY_ERROR_3);
      return;
    }

    goToPage('CardConfirmPay', {amount, dueDate: balanceDueDate});
  };

  const handleCheckbox = index => {
    if (index === 0) {
      setAmount(balanceAmount);
      setAmountInput('');
      setOpt0(true);
      setOpt1(false);
      setOpt2(false);
      setOpt3(false);
      inputRef.current.clearInput();
    } else if (index === 1) {
      setAmount(balanceMinimalAmount);
      setAmountInput('');
      setOpt0(false);
      setOpt1(true);
      setOpt2(false);
      setOpt3(false);
      inputRef.current.clearInput();
    } else if (index === 2) {
      setAmount(amountInput);
      inputRef.current.focus();
      setAmountInput('');
      setOpt0(false);
      setOpt1(false);
      setOpt2(true);
      setOpt3(false);
    } else if (index === 3) {
      setAmount(totalAmount);
      setAmountInput('');
      setOpt0(false);
      setOpt1(false);
      setOpt2(false);
      setOpt3(true);
      inputRef.current.clearInput();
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

      <PaymentModalDetail
        show={showDetail}
        data={{
          index: 1,
        }}
        onCancel={() => setShowDetail(false)}
      />

      <KeyboardAwareScrollView bounces={false}>
        <View style={styles.content}>
          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <Text style={styles.infoTitle}>{t('cardPay.label_0')}</Text>
              <Text numberOfLines={1} style={styles.infoUserName}>
                {userName}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoTitle}>{t('cardPay.label_1')}</Text>
              <Text style={styles.infoAmount}>{getRutFormat(userRut)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoTitle}>{t('cardPay.label_2')}</Text>
              <Text style={styles.infoAmount} testID={'balanceAmount'}>
                {currencyFormat(balanceAmount)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoTitle}>{t('cardPay.label_3')}</Text>
              <Text style={styles.infoAmount}>
                {currencyFormat(minimalAmount)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoTitle}>{t('cardPay.label_4')}</Text>
              <Text style={styles.infoAmount} testID={'balanceDueDate'}>
                {dateFormat(balanceDueDate)}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{t('cardPay.subheading')}</Text>

          <View style={[styles.payment, styles.banner]}>
            <Text style={styles.bannerText} testID={'paymentResume'}>
              {t('cardPay.label_6')} {currencyFormat(totalPayments)}
            </Text>
          </View>

          <View style={styles.optionsContainer}>
            <View style={[styles.optionsRow, styles.rowBorder]}>
              <Pressable
                testID="opt1"
                style={styles.checkContainer}
                onPress={() => handleCheckbox(0)}>
                <Checkbox
                  active={opt0}
                  type={`round`}
                  onChange={() => handleCheckbox(0)}
                />
                <View style={styles.summaryContainer}>
                  <Text style={styles.summary}>{t('cardPay.option_0')}</Text>
                  <Text style={styles.subheading}>{`${t(
                    'cardPay.label_8',
                  )} ${dateFormat(balanceDueDate)}`}</Text>
                </View>
              </Pressable>
              <Text style={styles.totalAmount}>
                {currencyFormat(realBalance)}
              </Text>
            </View>

            <View
              style={[styles.optionsRow, styles.rowBorder, styles.rowCenter]}>
              <Pressable
                testID="opt2"
                style={[styles.checkContainer, styles.rowCenter]}
                onPress={() => handleCheckbox(1)}>
                <Checkbox
                  active={opt1}
                  type={`round`}
                  onChange={() => handleCheckbox(1)}
                />
                <View style={styles.summaryContainer}>
                  <Text style={styles.summary}>{t('cardPay.option_1')}</Text>
                </View>
              </Pressable>
              <Text style={styles.amount} testID={'minimalAmount'}>
                {currencyFormat(balanceMinimalAmount)}
              </Text>
            </View>

            <View
              style={[styles.optionsRow, styles.rowBorder, styles.rowCenter]}>
              <Pressable
                testID="opt3"
                style={[styles.checkContainer, styles.rowCenter]}
                onPress={() => handleCheckbox(3)}>
                <Checkbox
                  active={opt3}
                  type={`round`}
                  onChange={() => handleCheckbox(3)}
                />
                <View style={styles.summaryContainer}>
                  <Text style={styles.summary}>{t('cardPay.option_3')}</Text>
                </View>
              </Pressable>
              <View style={styles.summaryInfo}>
                <Text style={styles.amount}>{currencyFormat(totalAmount)}</Text>
                <Pressable
                  onPress={() => setShowDetail(true)}
                  style={styles.infoButton}>
                  <Image source={InfoIcon} style={styles.infoIcon} />
                </Pressable>
              </View>
            </View>

            <View style={[styles.optionsRow, styles.rowCenter]}>
              <Pressable
                testID="opt4"
                style={[styles.checkContainer, styles.rowCenter]}
                onPress={() => handleCheckbox(2)}>
                <Checkbox
                  active={opt2}
                  type={`round`}
                  onChange={() => handleCheckbox(2)}
                />
                <View style={styles.summaryContainer}>
                  <Text style={styles.summary}>{t('cardPay.option_2')}</Text>
                </View>
              </Pressable>
              <View style={styles.formContainer}>
                <FormInput
                  testID="amount"
                  onFocus={() => handleCheckbox(2)}
                  ref={inputRef}
                  name={`amount`}
                  placeholder={``}
                  type={`currency`}
                  keyboardType={`number-pad`}
                  maxLength={10}
                  maxDigits={7}
                  value={`${amountInput}`}
                  onChange={value => {
                    setAmount(value);
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
      <View style={styles.button}>
        <Button
          onPress={() => next()}
          text={t('cardPay.btn')}
          variant={`primary`}
        />
      </View>
    </SafeAreaView>
  );
};

export default CardPayScreen;
