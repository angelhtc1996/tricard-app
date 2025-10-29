import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Text} from 'react-native';

const ErrorAlert = props => (
  <View
    style={[
      styles.container,
      props.text === null ? styles.hidden : styles.show,
    ]}>
    <Text style={styles.text}>{props.text === null ? '' : props.text}</Text>
  </View>
);

ErrorAlert.propTypes = {
  text: PropTypes.string,
};

export default ErrorAlert;
