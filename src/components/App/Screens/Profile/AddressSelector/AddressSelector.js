import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Text, Pressable, Image} from 'react-native';

import EditIcon from 'assets/images/edit.webp';

const AddressSelector = props => (
  <View style={styles.container}>
    <Pressable
      testID="btn"
      style={styles.buttonRight}
      activeOpacity={0.8}
      onPress={() => props.onPress()}>
      <Text numberOfLines={1} style={styles.label}>
        {props.defaultValue}
      </Text>
      <Image source={EditIcon} style={[styles.icon, styles.iconRight]} />
    </Pressable>
  </View>
);

AddressSelector.propTypes = {
  defaultValue: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default AddressSelector;
