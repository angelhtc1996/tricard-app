import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Card from 'components/App/Screens/Home/Card/Card';
import BlockButton from 'components/Shared/Buttons/BlockButton/BlockButton';
import ModalAmount from 'components/App/Screens/Home/ModalAmount/ModalAmount';
import CardPlaceholder from 'components/Shared/CardPlaceholder/CardPlaceholder';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {getElementsFormArray} from 'utils/utils/getElementsFormArray';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';
import {dateFormat} from 'utils/utils/dateFormat';

import {setProduct} from 'store/modules/customer';

import {
  setupCustomer,
  setupNonInvoicedMovements,
} from 'store/modules/customer/customer.actions';

import CONFIG from 'utils/config';
import Movements from 'components/App/Screens/Home/Movements/Movements';
import {useNavigation} from '@react-navigation/native';

const CreditCard = props => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  const {entityCode, productCode} = props;

  const dispatch = useReduxDispatch();

  const customer = useReduxSelector(state => state.customer.data);
  const nonInvoicedMovements = useReduxSelector(
    state => state.customer.nonInvoicedMovements,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);

  const [movements, setMovements] = useState([]);

  const [totalAmount, setTotalAmount] = useState(0);
  const [totalInvoiced, setTotalInvoiced] = useState(0);
  const [minimalAmount, setMinimalAmount] = useState(0);
  const [payDayLimit, setPayDayLimit] = useState(0);
  const [showModalAmount, setShowModalAmount] = useState(false);
  const [alertData, setAlertData] = useState(null);

  useEffect(() => {
    if (customer !== null) {
      setData(customer);
      setCardInformation(customer);
    }
  }, [customer]);

  useEffect(() => {
    setCardMovements(nonInvoicedMovements);
  }, [nonInvoicedMovements]);

  const handleError = error => {
    const parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      setAlertData({
        title: t(parseError[0]),
        summary: t(parseError[1]),
        show: true,
      });
    } else {
      setAlertData({
        title: 'Error',
        summary: error,
        show: true,
      });
    }
  };

  useEffect(() => {
    return navigation.addListener('tabPress', async () => {
      setIsLoading(true);
      dispatch(setProduct({entityCode, productCode}));
      try {
        await dispatch(setupNonInvoicedMovements()).unwrap();
        await dispatch(setupCustomer()).unwrap();
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        handleError(error.message);
      }
    });
  }, [navigation]);

  const setCardInformation = dataCard => {
    if (dataCard.accountStatement !== null) {
      const account = dataCard.accountStatement;

      if (account.amount) {
        setTotalInvoiced(account.amount);
      }
      if (account.minimalAmount) {
        setMinimalAmount(account.minimalAmount);
      }

      if (account.paymentDayLimit) {
        setPayDayLimit(account.paymentDayLimit);
      }
    }

    if (dataCard.financialInformation) {
      setTotalAmount(dataCard.financialInformation.totalAmount);
    }
  };

  const setCardMovements = dataCard => {
    if (dataCard !== null) {
      if (Array.isArray(dataCard) && dataCard.length > 0) {
        const dataArray = getElementsFormArray(
          orderArrayByDate([...dataCard], 'date'),
          0,
          CONFIG.MOVEMENTSONHOME,
        );
        setMovements(dataArray);
      } else {
        setMovements([]);
      }
    }
  };

  return (
    <View style={styles.card}>
      <ScrollView
        bounces={false}
        style={styles.scroll}
        showsVerticalScrollIndicator={true}>
        <ModalAmount
          data={data}
          show={showModalAmount}
          onCancel={() => setShowModalAmount(false)}
        />

        <InfoAlert
          data={alertData}
          confirmText={t('ok')}
          onConfirm={() => {
            setAlertData({title: '', summary: '', show: false});
          }}
        />

        {isLoading ? (
          <CardPlaceholder />
        ) : (
          <>
            <Card
              title={t('cardInformation.label_1')}
              entityCode={entityCode}
              productCode={productCode}
              showAmountDetail={true}
              openModalAmount={() => setShowModalAmount(true)}
              onLoader={props.onLoader}
              loaderCancel={props.loaderCancel}
            />

            <View style={styles.section4}>
              <View style={{flex: 1}}>
                <BlockButton
                  onPress={() => props.openPage('Withdrawals')}
                  variant={'primary'}
                  text={t('cardInformation.btn1')}
                />
              </View>

              <View style={styles.totalContainer}>
                <Text style={[styles.subheader, styles.rightAlign]}>
                  {t('cardInformation.label_5')}
                </Text>
                <Text style={[styles.amount, styles.rightAlign]}>
                  {currencyFormat(totalAmount)}
                </Text>
              </View>
            </View>

            <View style={styles.section5}>
              <Text style={styles.title}>{t('cardInformation.label_6')}</Text>
            </View>

            <View style={styles.section6}>
              <View style={{flex: 1}}>
                <Text style={styles.subheader}>
                  {t('cardInformation.label_7')}
                </Text>
                <Text style={[styles.amount, styles.redAmount]}>
                  {currencyFormat(totalInvoiced)}
                </Text>
              </View>
              <View style={{flex: 1}}>
                <Text style={[styles.subheader, styles.rightAlign]}>
                  {t('cardInformation.label_8')}
                </Text>
                <Text style={[styles.amount, styles.rightAlign]}>
                  {currencyFormat(minimalAmount)}
                </Text>
              </View>
            </View>

            <View style={styles.section7}>
              <View style={{flex: 1}}>
                <Text style={styles.subheader}>
                  {t('cardInformation.label_9')}
                </Text>
                <Text style={styles.due}>{dateFormat(payDayLimit)}</Text>
              </View>
              <View style={{flex: 1}}>
                <BlockButton
                  onPress={() => props.openPage('CardPay')}
                  variant={'primary'}
                  text={t('cardInformation.btn2')}
                />
              </View>
            </View>

            <Movements
              movementTitle={t('cardInformation.label_10')}
              movements={movements}
              moreTitle={t('cardInformation.label_11')}
              openPage={() => {
                props.openPage('Movements');
              }}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default CreditCard;
