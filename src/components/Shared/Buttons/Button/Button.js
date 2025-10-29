import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, Text} from 'react-native';

import CONFIG from 'utils/config';

const Button = props => {
  return (
    <Pressable
      testID={props.testID}
      disabled={
        !props.state || props.state === CONFIG.BTNSTATE[0] ? false : true
      }
      onPress={() => props.onPress()}
      style={[styles.btn, styles[props.variant], styles[props.state]]}>
      <Text style={styles[`text${props.variant}`]}>{props.text}</Text>
    </Pressable>
  );
};

Button.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.string.isRequired,
  state: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  onPress: PropTypes.func.isRequired,
};

export default Button;
