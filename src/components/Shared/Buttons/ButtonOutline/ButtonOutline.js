import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, Text} from 'react-native';

const ButtonOutline = props => (
  <Pressable
    testID={props.testID}
    style={[
      styles.btn,
      props.size != null && props.size === 'sm' ? styles.sm : styles.md,
    ]}
    onPress={() => props.onPress()}>
    <Text style={styles[props.variant]}>{props.text}</Text>
  </Pressable>
);

ButtonOutline.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  size: PropTypes.string,
};

export default ButtonOutline;
