import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Text, Image} from 'react-native';

import BanAlert from 'assets/images/ban-alert.webp';

const NoResultBox = props => (
  <View style={styles.container}>
    <Image source={BanAlert} style={styles.img} />
    <Text style={styles.text}>{props.text ? props.text : ''}</Text>
  </View>
);

NoResultBox.propTypes = {
  text: PropTypes.string,
};

export default NoResultBox;
