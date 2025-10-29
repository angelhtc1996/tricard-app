import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Text, Image} from 'react-native';

import NoOptionImage from 'assets/images/error-circle.webp';

const NoOptions = props => (
  <View style={styles.container}>
    <Image source={NoOptionImage} style={styles.image} />
    <Text style={styles.text}>{props.text}</Text>
  </View>
);

NoOptionImage.propTypes = {
  text: PropTypes.string.isRequired,
};

export default NoOptions;
