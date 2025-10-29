import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Text} from 'react-native';

const NoData = props => (
  <View style={styles.container}>
    <Text style={styles.text}>{props.text ? props.text : ''}</Text>
  </View>
);

NoData.propTypes = {
  text: PropTypes.string,
};

export default NoData;
