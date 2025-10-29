import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Image, Pressable} from 'react-native';

import Check from 'assets/images/checkbox-outline.webp';
import CheckActive from 'assets/images/checkbox-check.webp';
import Input from 'assets/images/input.webp';
import InputActive from 'assets/images/input_active.webp';

const Checkbox = props => {
  const getImage = () => {
    if (props.type === 'square') {
      if (props != null && props.active) {
        return CheckActive;
      }
      return Check;
    } else if (props.type === 'round') {
      if (props != null && props.active) {
        return InputActive;
      }
      return Input;
    }
  };

  const getStyles = () => {
    if (props.type === 'square') {
      return styles.check;
    } else if (props.type === 'round') {
      return styles.checkRound;
    }
    return styles.check;
  };

  return (
    <Pressable
      testID={props.testID}
      style={styles.btn}
      onPress={() => props.onChange()}>
      <Image source={getImage()} style={getStyles()} />
    </Pressable>
  );
};

Checkbox.propTypes = {
  testId: PropTypes.string,
  type: PropTypes.string.isRequired,
  active: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Checkbox;
