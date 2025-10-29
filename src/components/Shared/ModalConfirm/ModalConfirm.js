import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View, Text, Image, ScrollView} from 'react-native';

import Button from 'components/Shared/Buttons/Button/Button';

import Logo from 'assets/images/tricot-visa-512.webp';
import SuccessImage from 'assets/images/check-circle.webp';
import ErrorImage from 'assets/images/error-circle.webp';

import CONFIG from 'utils/config';

const ModalConfirm = props => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getModalStatus();
  }, [props]);

  const getModalStatus = () => {
    if (props != null && props.data != null && props.data.show != null) {
      if (props.data.show) {
        setShowModal(true);
      } else {
        setShowModal(false);
      }
    } else {
      setShowModal(false);
    }
  };

  return (
    <Modal
      style={styles.container}
      animationType="slide"
      visible={showModal}
      supportedOrientations={['portrait', 'landscape']}>
      <ScrollView
        bounces={false}
        style={styles.content}
        showsVerticalScrollIndicator={true}>
        <Image source={Logo} style={styles.logo} />

        {props.data && props.data.approved != null && (
          <>
            {props.data.approved && (
              <View style={[styles.successContainer, styles.messageContainer]}>
                <Image source={SuccessImage} style={styles.image} />
                <Text style={styles.title}>
                  {props.data != null && props.data.message != null
                    ? props.data.message
                    : ''}
                </Text>
              </View>
            )}

            {!props.data.approved && (
              <View style={[styles.errorContainer, styles.messageContainer]}>
                <Image source={ErrorImage} style={styles.image} />
                <Text style={styles.title}>
                  {props.data != null && props.data.message != null
                    ? props.data.message
                    : ''}
                </Text>
              </View>
            )}
          </>
        )}
      </ScrollView>

      <View style={styles.button}>
        <Button
          onPress={() => props.onCancel()}
          text={props && props.buttonText ? props.buttonText : ''}
          variant={'primary'}
          state={CONFIG.BTNSTATE[0]}
        />
      </View>
    </Modal>
  );
};

ModalConfirm.propTypes = {
  onCancel: PropTypes.func.isRequired,
  data: PropTypes.object,
  buttonText: PropTypes.string.isRequired,
};

export default ModalConfirm;
