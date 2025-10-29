import React from 'react';
import PropTypes from 'prop-types';
import {Image, Platform, TouchableOpacity} from 'react-native';

import normalize from 'react-native-normalize';

import Icon from 'assets/images/arrow-up.webp';

import CONFIG from 'utils/config';

const ScrollIcon = props => {
  const handleAction = () => {
    props.onPress();
  };
  return (
    <TouchableOpacity
      testID="scrollBtn"
      onPress={handleAction}
      activeOpacity={CONFIG.ACTIVEOPACITY}>
      <Image
        testID="scrollImg"
        source={Icon}
        style={{
          width: normalize(20),
          height: normalize(20),
          marginEnd: Platform.OS === 'ios' ? normalize(16) : normalize(10),
          marginStart: normalize(8),
          resizeMode: 'contain',
        }}
      />
    </TouchableOpacity>
  );
};

ScrollIcon.propTypes = {
  onPress: PropTypes.func,
};

export default ScrollIcon;
