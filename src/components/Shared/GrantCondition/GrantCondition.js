import React from 'react';
import {Text, View} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import styles from './styles';

const GrantCondition = () => {
  const {t} = useTranslation();
  return (
    <View>
      <Text style={styles.text}>{t('grant-condition.grant-politics')}</Text>

      <Text style={styles.text}>{t('grant-condition.declare-to-know')}</Text>

      <Text style={styles.text}>{t('grant-condition.declare-conformity')}</Text>

      <Text style={styles.text}>{t('grant-condition.request-amount')}</Text>

      <Text style={styles.text}>{t('grant-condition.transaction-made')}</Text>
    </View>
  );
};

export default GrantCondition;
