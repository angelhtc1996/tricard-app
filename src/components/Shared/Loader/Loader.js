import React, {useEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View} from 'react-native';

import LottieView from 'lottie-react-native';

import loaderFile from 'assets/data/loader.json';

const Loader = props => {
  let animationRef = useRef(null);

  useEffect(() => {
    if (animationRef != null) {
      if (props.show) {
        animationRef.play();
      } else {
        animationRef.pause();
      }
    }

    return () => {
      if (animationRef != null) {
        animationRef.pause();
      }
    };
  }, [props, animationRef]);

  return (
    <Modal animationType="none" transparent visible={props.show}>
      <View style={styles.modalContainer}>
        <LottieView
          ref={animation => {
            animationRef = animation;
          }}
          source={loaderFile}
          autoPlay
          loop
          style={styles.animation}
        />
      </View>
    </Modal>
  );
};

Loader.propTypes = {
  show: PropTypes.bool.isRequired,
};

export default Loader;
