import React from 'react';
import {Text, View, BackHandler, Image} from 'react-native';
import Button from 'components/Shared/Buttons/Button/Button';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import WarningIcon from 'assets/images/warning.png';

import styles from './styles';

const Rooted = () => {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <Image source={WarningIcon} style={styles.icon} />
      <Text style={styles.title}>{t('rooted.security-title')}</Text>
      <Text style={styles.body}>{t('rooted.security-description')}</Text>
      <Button
        onPress={() => BackHandler.exitApp()}
        text={t('rooted.exit')}
        variant={`primary`}
      />
    </View>
  );
};

export default Rooted;
