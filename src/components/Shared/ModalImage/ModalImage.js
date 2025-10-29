import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Image, Modal, Pressable, View, Text} from 'react-native';

import CloseIcon from 'assets/images/document_close.webp';
import styles from './styles';

import {useTranslation} from 'react-i18next';

const ModalImage = props => {
  const [error, setError] = useState(null);
  const {t} = useTranslation();

  return (
    <Modal
      style={styles.container}
      transparent={true}
      animationType="slide"
      visible={props ? props.show : false}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Pressable
            onPress={() => props.onClose()}
            style={styles.containerIcon}>
            <Image
              source={CloseIcon}
              color={'white'}
              style={styles.closeIcon}
            />
          </Pressable>
          {error && <Text style={styles.errorText}>{error}</Text>}
          {!error && (
            <Image
              testID="image"
              source={{uri: props.imageUrl}}
              style={{height: 300, resizeMode: 'contain'}}
              onError={() => setError(t('benefits.error-image'))}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

ModalImage.propTypes = {
  show: PropTypes.bool.isRequired,
  imageUrl: PropTypes.string.isRequired,
  onClose: PropTypes.func,
};

export default ModalImage;
