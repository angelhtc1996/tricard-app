import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, Text} from 'react-native';

const ButtonLink = props => (
  <Pressable testID="btn" style={styles.btn} onPress={() => props.onPress()}>
    <Text style={styles[props.variant]}>{props.text}</Text>
  </Pressable>
);

ButtonLink.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default ButtonLink;
