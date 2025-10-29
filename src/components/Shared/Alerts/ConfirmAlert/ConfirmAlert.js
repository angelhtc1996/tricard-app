import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Modal, View, Text} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Button from 'components/Shared/Buttons/Button/Button';

import CONFIG from 'utils/config';

const ConfirmAlert = props => {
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

          <View style={styles.btnConfirmContainer}>
            <Button
              onPress={() => props.onConfirm()}
              text={props.confirmText ? props.confirmText : t('ok')}
              variant={'primary'}
              state={CONFIG.BTNSTATE[0]}
            />
          </View>

          <View style={styles.btnCancelContainer}>
            <Button
              onPress={() => props.onCancel()}
              text={props.cancelText ? props.cancelText : t('cancel')}
              variant={'secondary'}
              state={CONFIG.BTNSTATE[0]}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

ConfirmAlert.propTypes = {
  data: PropTypes.object,
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ConfirmAlert;
