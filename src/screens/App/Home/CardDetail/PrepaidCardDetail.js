import React, {useEffect, useState} from 'react';
import {View, Text, VirtualizedList, Image, Pressable} from 'react-native';
import MovementDetailItem from 'components/Shared/MovementDetailItem/MovementDetailItem';
import styles from './styles';
import {useReduxDispatch, useReduxSelector} from 'store';
import {setupPayments} from 'store/modules/customer/customer.actions';
import Balance from 'components/App/Screens/Home/Card/Balance';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import Plastic from 'components/App/Screens/Home/Plastic/Plastic';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import MovementsIcon from 'assets/images/movements.png';
import CartolasIcon from 'assets/images/cartolas.png';
import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

const PrepaidCardDetail = () => {
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const payments = useReduxSelector(state => state.customer.payments);
  const [alertData, setAlertData] = useState(null);

  useEffect(() => {
    const setPayments = async () => {
      if (isFocused) {
        const parent = navigation.getParent();
        parent.setOptions({tabBarVisible: true});
        try {
          await dispatch(setupPayments(1)).unwrap();
        } catch (error) {
          handleError(error.message);
        }
      }
    };
    setPayments();
  }, [isFocused]);

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleError = error => {
    let parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      showAlertMessage(t(parseError[0]), t(parseError[1]));
    } else {
      showAlertMessage('Error', error);
    }
  };

  const getItem = (data, index) => {
    const item = data[index];
    return {
      ...item,
      key: index + 1,
    };
  };

  const getItemCount = data => {
    if (Array.isArray(data)) {
      return data.length;
    }
    return 0;
  };

  return (
    <View style={styles.container}>
      <InfoAlert
        data={alertData}
        confirmText={t('cardInformation.btn0')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <Plastic displayBtnData={true} showExpiredDate={true} showCVV={true} />

      <View style={styles.containerLink}>
        <Pressable
          testID="invoicedMovementLink"
          style={[styles.btnContainer, styles.mr]}
          onPress={() => navigation.navigate('InvoicedMovement')}>
          <Image source={MovementsIcon} />
          <Text style={styles.textLink}>
            {t('cardInformation.prepaid.movements')}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.btnContainer, styles.ml]}
          onPress={() => navigation.navigate('Statement')}>
          <Image source={CartolasIcon} />
          <Text style={styles.textLink}>
            {t('cardInformation.prepaid.statement-prepaid')}
          </Text>
        </Pressable>
      </View>

      <Balance />

      <View style={{flex: 1}}>
        <Text style={styles.title}>
          {t('cardInformation.prepaid.lastPayments')}
        </Text>

        <VirtualizedList
          testID="listPayment"
          data={payments}
          initialNumToRender={4}
          renderItem={({item, index}) => (
            <MovementDetailItem item={item} index={index} />
          )}
          keyExtractor={item => item.key}
          getItemCount={getItemCount}
          getItem={getItem}
        />
      </View>
    </View>
  );
};

export default PrepaidCardDetail;
