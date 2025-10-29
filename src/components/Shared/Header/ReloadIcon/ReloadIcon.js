import React from 'react';
import PropTypes from 'prop-types';
import {Image, Platform, TouchableOpacity} from 'react-native';
import normalize from 'react-native-normalize';
import Icon from 'assets/images/reload.webp';

import CONFIG from 'utils/config';

const ReloadIcon = props => {
  const handleAction = () => {
    props.onPress();
  };
  return (
    <TouchableOpacity
      testID="reloadBtn"
      onPress={handleAction}
      activeOpacity={CONFIG.ACTIVEOPACITY}>
      <Image
        testID="reloadImg"
        source={Icon}
        style={{
          width: normalize(20),
          height: normalize(20),
          padding: normalize(10),
          marginEnd: Platform.OS === 'ios' ? normalize(16) : normalize(10),
          resizeMode: 'contain',
        }}
      />
    </TouchableOpacity>
  );
};

ReloadIcon.propTypes = {
  onPress: PropTypes.func,
};

export default ReloadIcon;
