import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, Image, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import Button from 'components/Shared/Buttons/Button/Button';

import Logo from 'assets/images/tricot-visa-512.webp';
import SuccessImage from 'assets/images/check-circle.webp';
import ErrorImage from 'assets/images/error-circle.webp';

import {clearwithdrawalData} from 'store/modules/withdrawal';

const BpmResultScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const confirmation = useReduxSelector(state => state.withdrawal.confirmation);
  const superMode = useReduxSelector(state => state.withdrawal.superMode);

  const [approved, setApproved] = useState(false);
  const [description, setDescription] = useState(null);

  useEffect(() => {
    getwithdrawalState();
  }, []);

  const getwithdrawalState = () => {
    let status;

    if (confirmation.statusCodeWithdrawal) {
      status = confirmation.statusCodeWithdrawal;
    } else {
      status = confirmation.statusDepTransaction;
    }

    setDescription(confirmation.statusDescription);

    if (
      ['DEPOSIT_APPROVE_ONLINE', 'DEPOSIT_APPROVE_OFFLINE'].includes(status)
    ) {
      setApproved(true);
    }
  };

  const goToHome = () => {
    dispatch(clearwithdrawalData());
    navigation.reset({
      index: 0,
      routes: [{name: 'Home'}],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <ScrollView
        style={{flex: 1}}
        bounces={false}
        showsVerticalScrollIndicator={true}>
        <Image source={Logo} style={styles.logo} />

        {approved != null && (
          <View>
            {approved && (
              <View style={[styles.successContainer, styles.messageContainer]}>
                <Image source={SuccessImage} style={styles.image} />
                <Text style={styles.title}>
                  {description
                    ? description
                    : superMode
                    ? t('withdrawals.result.success_message_sav_0')
                    : t('withdrawals.result.success_message_0')}
                </Text>
              </View>
            )}

            {!approved && (
              <View style={[styles.errorContainer, styles.messageContainer]}>
                <Image source={ErrorImage} style={styles.image} />
                <Text style={styles.title}>
                  {description
                    ? description
                    : superMode
                    ? t('withdrawals.result.error_message_sav_0')
                    : t('withdrawals.result.error_message_0')}
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
      <View style={styles.button}>
        <Button
          onPress={() => goToHome()}
          text={t('withdrawals.result.btn')}
          variant={`primary`}
        />
      </View>
    </SafeAreaView>
  );
};

export default BpmResultScreen;
