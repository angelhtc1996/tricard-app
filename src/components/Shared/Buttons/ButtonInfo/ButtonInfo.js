import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, Image, Text} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import InfoImage from 'assets/images/info-insurance.webp';

const ButtonInfo = props => {
  const {t} = useTranslation();

  return (
    <Pressable
      testID="btn"
      onPress={() => props.onPress()}
      style={styles.container}>
      <Image source={InfoImage} style={styles.infoIcon} />
      {props && props.showLabel && (
        <Text style={[styles.textInfo, styles.ml]}>
          {t('buttonInfo.label_0')}
        </Text>
      )}
    </Pressable>
  );
};

ButtonInfo.propTypes = {
  onPress: PropTypes.func.isRequired,
  showLabel: PropTypes.bool.isRequired,
};

export default ButtonInfo;
