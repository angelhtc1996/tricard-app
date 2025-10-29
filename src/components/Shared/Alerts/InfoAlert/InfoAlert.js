import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Modal, View, Text, Pressable} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

const InfoAlert = props => {
  const {t} = useTranslation();

  return (
    <Modal
      animationType="none"
      transparent
      visible={props.data ? props.data.show : false}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.modalContainer}>
        <View style={styles.modalBody}>
          {props.data && (
            <View style={styles.content}>
              <Text style={styles.title}>
                {props.data.title ? props.data.title : ''}
              </Text>
              <Text style={styles.summary}>
                {props.data.summary ? props.data.summary : ''}
              </Text>
            </View>
          )}

          <View style={styles.btnContainer}>
            <Pressable
              style={styles.btnConfirm}
              onPress={() => props.onConfirm()}>
              <Text style={styles.btnConfirmText}>
                {props.confirmText ? props.confirmText : t('ok')}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

InfoAlert.propTypes = {
  data: PropTypes.object,
  confirmText: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
};

export default InfoAlert;
