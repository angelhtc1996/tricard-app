import React from 'react';
import {Text, View} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';
import styles from './styles';

const CreditInfo = () => {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      {/* <Text style={styles.description}>
        <Text style={styles.title}>{t('credit-info.cae')}: </Text>
        {t('credit-info.cae-description')}
      </Text>
      <Text style={styles.description}>
        <Text style={styles.title}>{t('credit-info.total-credit-cost')}: </Text>
        {t('credit-info.total-credit-cost-description')}
      </Text> */}
      <Text style={styles.grantCondition}>
        {t('credit-info.grant-condition')}
      </Text>
    </View>
  );
};

export default CreditInfo;
