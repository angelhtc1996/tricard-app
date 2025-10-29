import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Modal, View, Image, Text, Pressable} from 'react-native';

import CheckIcon from 'assets/images/check.webp';
import CloseIcon from 'assets/images/close.webp';

const SuccessAlert = props => {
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
              <View style={styles.iconContainer}>
                <Image source={CheckIcon} style={styles.check} />
              </View>
              <View style={styles.infoContainer}>
                <Text style={styles.title}>
                  {props.data.title ? props.data.title : ''}
                </Text>
                <Text style={styles.summary}>
                  {props.data.summary ? props.data.summary : ''}
                </Text>
              </View>
              <View style={styles.closeContainer}>
                <Pressable
                  style={styles.btnClose}
                  onPress={() => props.onConfirm()}>
                  <Image source={CloseIcon} style={styles.btnCloseImage} />
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

SuccessAlert.propTypes = {
  data: PropTypes.object,
  onConfirm: PropTypes.func.isRequired,
};

export default SuccessAlert;
