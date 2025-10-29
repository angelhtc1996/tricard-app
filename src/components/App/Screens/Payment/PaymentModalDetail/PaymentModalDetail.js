import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View, Text, Image, Pressable} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {openUrlAction} from 'utils/utils/openUrlAction';

import CloseIcon from 'assets/images/sidebar_close.webp';

import CONFIG from 'utils/config';

const PaymentModalDetail = props => {
  const {t} = useTranslation();

  const callToSupport = () => {
    openUrlAction('phone', CONFIG.PHONESERVICE0);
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
              testID="btn"
              style={styles.closeContainer}
              onPress={() => props.onCancel()}>
              <Image source={CloseIcon} style={styles.closeIcon} />
            </Pressable>

            <View style={styles.infoContainer}>
              <Text style={[styles.summary, styles.textmb]}>
                {t('cardPay.label_13')}
              </Text>

              <View style={styles.ul}>
                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_14')}
                  </Text>
                </View>

                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_15')}
                  </Text>
                </View>

                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_16')}
                  </Text>
                </View>

                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_17')}
                  </Text>
                </View>

                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_18')}
                  </Text>
                </View>

                <View style={styles.listRow}>
                  <View style={styles.listPoint} />
                  <Text style={[styles.summary, styles.textms]}>
                    {t('cardPay.label_19')}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.phoneContainer}>
              <Text style={styles.summary}>{t('cardPay.label_20')}</Text>
              <Pressable
                testID="callPhone"
                style={styles.phoneAction}
                onPress={() => callToSupport()}>
                <Text style={styles.headingAmount}>{CONFIG.PHONESERVICE0}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

PaymentModalDetail.propTypes = {
  show: PropTypes.bool,
  data: PropTypes.object,
  onCancel: PropTypes.func.isRequired,
};

export default PaymentModalDetail;
