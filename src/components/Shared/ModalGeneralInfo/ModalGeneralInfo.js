import React from 'react';
import PropTypes from 'prop-types';
import {Modal, View, Image, Text, Pressable} from 'react-native';

import CloseIcon from 'assets/images/document_close.webp';
import styles from './styles';
const ModalGeneralInfo = props => {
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
              <Text style={styles.title}>{props.title}</Text>
              <Pressable
                testID="cancelBtn"
                style={styles.closeContainer}
                onPress={() => props.onCancel()}>
                <Image source={CloseIcon} style={styles.closeIcon} />
              </Pressable>
            </View>
            {props.description}
          </View>
        </View>
      </View>
    </Modal>
  );
};

ModalGeneralInfo.propTypes = {
  show: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.object.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ModalGeneralInfo;
