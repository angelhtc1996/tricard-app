import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, View, Text, ImageBackground} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {truncate} from 'utils/utils/truncate';

import Logo from 'assets/images/logo_tricot.webp';

const BenefitItem = props => {
  const {t} = useTranslation();

  return (
    <Pressable
      testID="pressableBtn"
      style={styles.card}
      onPress={() => props.onPress()}>
      <View style={styles.infoContainer}>
        <Text style={styles.cardTitle}>{props.title ? props.title : ''}</Text>
        <Text style={styles.cardDescription}>
          {props.summary ? truncate(props.summary, 70) : ''}
        </Text>
      </View>
      <ImageBackground
        source={props.thumbnail ? {uri: props.thumbnail} : Logo}
        imageStyle={styles.imageBackgroud}
        style={styles.cardImage}>
        <View style={styles.btnAction}>
          <Text style={styles.textAction}>{t('benefits.label_5')}</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

BenefitItem.propTypes = {
  title: PropTypes.string,
  summary: PropTypes.string,
  thumbnail: PropTypes.string,
  onPress: PropTypes.func.isRequired,
};

export default BenefitItem;
