import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Text, Image, Pressable} from 'react-native';

import ButtonOutline from 'components/Shared/Buttons/ButtonOutline/ButtonOutline';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {currencyFormat} from 'utils/utils/currencyFormat';

import SearchIcon from 'assets/images/search_red.webp';

const RenegotiationCard = props => {
  const {t} = useTranslation();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.summary}>
          {t('renegotiations.step1.label_4')} {props.index}
        </Text>
        <View style={styles.detailOptions}>
          <Text style={styles.summary}>
            {t('renegotiations.step1.label_5')}
          </Text>
          <Pressable
            style={styles.btnDetail}
            onPress={() => props.onDetail()}
            testID={`renegotiationCardOption-${props.index}`}>
            <Image source={SearchIcon} style={styles.icon} />
          </Pressable>
        </View>
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={[styles.label, styles.textmb]}>
            {t('renegotiations.step1.label_6')}
          </Text>
          <Text
            style={[styles.headingAmount, styles.textRight]}
            testID={`renegotiationCard-${props.index}.amount`}>
            {currencyFormat(props.amount)}
          </Text>
        </View>
        <View>
          <Text style={[styles.label, styles.textmb]}>
            {t('renegotiations.step1.label_7')}
          </Text>
          <Text
            style={[styles.summary, styles.textCenter]}
            testID={`renegotiationCard-${props.index}.quota`}>
            {props.quotas}
          </Text>
        </View>
        <View>
          <Text style={[styles.label, styles.textmb]}>
            {t('renegotiations.step1.label_8')}
          </Text>
          <Text
            style={[styles.summary, styles.textRight]}
            testID={`renegotiationCard-${props.index}.total`}>
            {currencyFormat(props.total)}
          </Text>
        </View>
      </View>
      <View style={styles.btnContainer}>
        <ButtonOutline
          testID={`renegotiationCard-${props.index}.btn`}
          onPress={() => props.onDetail()}
          text={t('renegotiations.step1.btn_1')}
          variant={'primary'}
          size={'sm'}
        />
      </View>
    </View>
  );
};

RenegotiationCard.propTypes = {
  onDetail: PropTypes.func.isRequired,
  index: PropTypes.number,
  amount: PropTypes.number,
  quotas: PropTypes.number,
  total: PropTypes.number,
};

export default RenegotiationCard;
