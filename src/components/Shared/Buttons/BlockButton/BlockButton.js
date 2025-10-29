import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Pressable, Text} from 'react-native';

const BlockButton = props => (
  <Pressable onPress={() => props.onPress()} testID="btn">
    <View style={[styles.btn, styles[props.variant]]}>
      <Text style={styles[`text${props.variant}`]}>{props.text}</Text>
    </View>
  </Pressable>
);

BlockButton.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.string.isRequired,
  width: PropTypes.number,
  onPress: PropTypes.func.isRequired,
};

export default BlockButton;
