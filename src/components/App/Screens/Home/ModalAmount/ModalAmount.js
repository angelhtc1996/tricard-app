import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View, Text, Image, Pressable} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {currencyFormat} from 'utils/utils/currencyFormat';

import CloseIcon from 'assets/images/sidebar_close.webp';

const ModalAmount = props => {
  const {t} = useTranslation();

  const getTotalAmount = mode => {
    if (props && props.data && props.data.financialInformation) {
      if (mode === 0 && props.data.financialInformation.totalAmount) {
        return props.data.financialInformation.totalAmount;
      } else if (
        mode === 1 &&
        props.data.financialInformation.availableAmount
      ) {
        return props.data.financialInformation.availableAmount;
      } else if (
        mode === 2 &&
        props.data.financialInformation.associatedCommerceAvailableAmount
      ) {
        return props.data.financialInformation
          .associatedCommerceAvailableAmount;
      } else if (
        mode === 3 &&
        props.data.financialInformation.internationalAvailableAmount
      ) {
        return props.data.financialInformation.internationalAvailableAmount;
      } else if (
        mode === 4 &&
        props.data.financialInformation.withdrawalAvailableAmount
      ) {
        return props.data.financialInformation.withdrawalAvailableAmount;
      }
    }
    return 0;
  };

  return (
    <Modal
      style={styles.container}
      animationType="slide"
      transparent
      visible={props ? props.show : false}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.modalContainer}>
        <View style={styles.modalBody}>
          <View style={styles.content}>
            <Pressable
              style={styles.closeContainer}
              onPress={() => props.onCancel()}>
              <Image source={CloseIcon} style={styles.closeIcon} />
            </Pressable>

            <View style={styles.header}>
              <Text style={styles.title}>{t('modalAmount.label_0')}</Text>
              <Text style={styles.title}>{t('modalAmount.label_1')}</Text>
            </View>

            <View style={styles.tableContainer}>
              <View style={styles.tableRow}>
                <Text style={styles.subheader}>{t('modalAmount.label_2')}</Text>
                <Text style={styles.amount}>
                  {currencyFormat(getTotalAmount(0))}
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={styles.subheader}>{t('modalAmount.label_3')}</Text>
                <Text style={styles.amount}>
                  {currencyFormat(getTotalAmount(4))}
                </Text>
              </View>

              <View style={styles.tableRow}>
                <View>
                  <Text style={styles.subheader}>
                    {t('modalAmount.label_4')}
                  </Text>
                  <Text style={styles.subh2}>{t('modalAmount.label_5')}</Text>
                </View>
                <Text style={styles.amount}>
                  {currencyFormat(getTotalAmount(1))}
                </Text>
              </View>

              <View style={styles.tableRow}>
                <View>
                  <Text style={styles.subheader}>
                    {t('modalAmount.label_6')}
                  </Text>
                  <Text style={styles.subh2}>{t('modalAmount.label_5')}</Text>
                </View>
                <Text style={styles.amount}>
                  {currencyFormat(getTotalAmount(2))}
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={styles.subheader}>{t('modalAmount.label_7')}</Text>
                <Text style={styles.amount}>
                  {currencyFormat(getTotalAmount(3))}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

ModalAmount.propTypes = {
  show: PropTypes.bool,
  data: PropTypes.object,
  onCancel: PropTypes.func.isRequired,
};

export default ModalAmount;
