import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useSelector} from 'react-redux';
import {
  View,
  Text,
  Image,
  StatusBar,
  ScrollView,
  Pressable,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Button from 'components/Shared/Buttons/Button/Button';
import Checkbox from 'components/Shared/Checkbox/Checkbox';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {getRutFormat} from 'utils/utils/getRutFormat';
import {getWebPaymentSite} from 'services/Shared/getWebPaymentSite';

import ServipagImage from 'assets/images/servipag.webp';
import WebpayImage from 'assets/images/webpay_plus.webp';

import CONFIG from 'utils/config';

const CardConfirmPayScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const customer = useSelector(state => state.customer.data);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const [userName, setUserName] = useState('');
  const [rut, setRut] = useState('');
  const [amount, setAmount] = useState(0);
  const [balanceDueDate, setBalanceDueDate] = useState('');

  const [opt0, setOpt0] = useState(false);
  const [opt1, setOpt1] = useState(false);

  useEffect(() => {
    if (route && route.params) {
      if (route.params.amount) {
        setAmount(parseInt(route.params.amount));
      }
      if (route.params.dueDate) {
        setBalanceDueDate(route.params.dueDate);
      }
    }
  }, []);

  useEffect(() => {
    if (customer) {
      setCustomerData();
    }
  }, [customer]);

  const setCustomerData = () => {
    if (customer != null) {
      const name = customer.name ? customer.name : '';
      const customerRut = customer.identificationNumber
        ? customer.identificationNumber
        : '';
      setUserName(name);
      setRut(customerRut);
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleCheckbox = index => {
    if (index === 0) {
      setOpt0(true);
      setOpt1(false);
    } else if (index === 1) {
      setOpt0(false);
      setOpt1(true);
    }
  };

  const pay = async () => {
    if (!opt0 && !opt1) {
      showAlertMessage(
        t('cardConfirmPay.alert_title_0'),
        t('cardConfirmPay.alert_summary_0'),
      );
      return;
    }
    let url = '';
    let method = 'webpay';
    let customerData = null;
    if (opt0) {
      url = CONFIG.WEBPAYURL;
    } else {
      url = CONFIG.SERVIPAGURL;
      method = 'servipag';
      const name = customer.name ? customer.name : '';
      const firstLastname = customer.firstLastname
        ? customer.firstLastname
        : '';
      const secondLastname = customer.secondLastname
        ? customer.secondLastname
        : '';
      const customerName = `${name} ${firstLastname} ${secondLastname}`;
      const customerEmail = customer.email ? customer.email : '';
      customerData = {
        name: customerName,
        email: customerEmail,
        duedate: balanceDueDate,
      };
    }

    setShowLoader(true);
    try {
      const response = await getWebPaymentSite(
        url,
        rut,
        amount,
        method,
        customerData,
        null,
      );
      setShowLoader(false);
      goToPage('PaymentWebview', {html: response});
    } catch (e) {
      setShowLoader(false);
      showAlertMessage(
        t('cardConfirmPay.alert_title_1'),
        t('cardConfirmPay.alert_summary_1'),
      );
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
        confirmText={'Aceptar'}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <ScrollView
        bounces={false}
        style={styles.content}
        showsVerticalScrollIndicator={true}>
        <Text style={styles.title}>{t('cardConfirmPay.subheading_0')}</Text>

        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.subheading}>{t('cardConfirmPay.label_0')}</Text>
            <Text style={styles.summary}>{userName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.subheading}>{t('cardConfirmPay.label_1')}</Text>
            <Text style={styles.summary}>{getRutFormat(rut)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.subheading}>{t('cardConfirmPay.label_2')}</Text>
            <Text style={styles.summary}>{currencyFormat(amount)}</Text>
          </View>
        </View>

        <Text style={styles.title}>{t('cardConfirmPay.subheading_1')}</Text>

        <View style={styles.optionsRow}>
          <Pressable
            testID="opt1"
            style={styles.checkContainer}
            onPress={() => handleCheckbox(0)}>
            <Checkbox
              testID="opt1Check"
              active={opt0}
              type={'round'}
              onChange={() => handleCheckbox(0)}
            />
            <Image source={WebpayImage} style={styles.imagepay} />
          </Pressable>
          <Pressable
            testID="opt2"
            style={styles.checkContainer}
            onPress={() => handleCheckbox(1)}>
            <Checkbox
              testID="opt2Check"
              active={opt1}
              type={'round'}
              onChange={() => handleCheckbox(1)}
            />
            <Image source={ServipagImage} style={styles.imagepay} />
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.button}>
        <Button
          onPress={() => pay()}
          text={t('cardConfirmPay.btn')}
          variant={'primary'}
        />
      </View>
    </SafeAreaView>
  );
};

export default CardConfirmPayScreen;
