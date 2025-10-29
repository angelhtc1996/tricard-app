import React, {useEffect, useState} from 'react';
import {View, Text, Image} from 'react-native';
import Button from 'components/Shared/Buttons/Button/Button';

import {useNavigation, useRoute} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import ErrorImage from 'assets/images/error-circle.webp';
import styles from './styles';

const NoWithdrawals = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const [errorMessage, setErrorMessage] = useState(
    t('noWithdrawals.fails-credit-policies'),
  );

  useEffect(() => {
    if (route?.params?.message) {
      setErrorMessage(route.params.message);
    }
  });

  const backHome = () => {
    navigation.reset({
      index: 0,
      routes: [{name: 'Home'}],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text adjustsFontSizeToFit numberOfLines={1} style={styles.title}>
        {t('noWithdrawals.credit-assessment')}
      </Text>
      <Text style={styles.subtitle}>{t('noWithdrawals.requirements')}</Text>

      <Text style={styles.item}>
        <Text style={styles.number}>1.</Text>{' '}
        {t('noWithdrawals.no-renegotiation')}
      </Text>
      <Text style={styles.item}>
        <Text style={styles.number}>2.</Text>{' '}
        {t('noWithdrawals.accounts-a-day')}
      </Text>
      <Text style={styles.item}>
        <Text style={styles.number}>3.</Text>{' '}
        {t('noWithdrawals.no-business-reports')}
      </Text>
      <Text style={styles.item}>
        <Text style={styles.number}>4.</Text>{' '}
        {t('noWithdrawals.pass-evaluation')}
      </Text>

      <View style={[styles.errorContainer, styles.messageContainer]}>
        <Image source={ErrorImage} style={styles.image} />
        <Text style={styles.message}>{errorMessage}</Text>
      </View>
      <View style={styles.button}>
        <Button
          onPress={() => backHome()}
          text={t('back')}
          variant={'primary'}
        />
      </View>
    </SafeAreaView>
  );
};

export default NoWithdrawals;
