import React from 'react';
import {Text, View, Image} from 'react-native';
import Button from 'components/Shared/Buttons/Button/Button';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';
import {openUrlAction} from 'utils/utils/openUrlAction';

import DownloadUpdateIcon from 'assets/images/download-update.png';
import styles from './styles';

const Updater = ({url}) => {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <Image source={DownloadUpdateIcon} style={styles.icon} />
      <Text style={styles.title}>{t('updater.title')}</Text>
      <Text style={styles.body}>{t('updater.description')}</Text>
      <Button
        onPress={() => openUrlAction('web', url)}
        text={t('updater.button')}
        variant={`primary`}
      />
    </View>
  );
};

export default Updater;
