import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View, Text, Image, Pressable} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import CloseIcon from 'assets/images/document_close.webp';

const ModalPasswordInfo = props => {
  const {t} = useTranslation();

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
            <View style={styles.header}>
              <Text style={styles.title}>{t('changePassword.label_1')}</Text>
              <Pressable
                style={styles.closeContainer}
                onPress={() => props.onCancel()}>
                <Image source={CloseIcon} style={styles.closeIcon} />
              </Pressable>
            </View>

            <Text style={styles.summary}>{t('changePassword.label_2')}</Text>

            <Text style={styles.mb}>
              <Text style={styles.list}>{t('changePassword.label_6')}</Text>
              <Text style={styles.summary}> {t('changePassword.label_3')}</Text>
            </Text>

            <Text style={styles.mb}>
              <Text style={styles.list}>{t('changePassword.label_7')}</Text>
              <Text style={styles.summary}> {t('changePassword.label_4')}</Text>
            </Text>

            <Text style={styles.mb}>
              <Text style={styles.list}>{t('changePassword.label_8')}</Text>
              <Text style={styles.summary}> {t('changePassword.label_5')}</Text>
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

ModalPasswordInfo.propTypes = {
  show: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ModalPasswordInfo;
