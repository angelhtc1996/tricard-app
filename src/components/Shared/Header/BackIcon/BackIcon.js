import React from 'react';

import {Image, Platform} from 'react-native';
import normalize from 'react-native-normalize';

import Icon from 'assets/images/arrow-left.webp';

const BackIcon = () => (
  <Image
    testID="backImg"
    source={Icon}
    style={{
      width: normalize(23),
      height: normalize(22),
      marginStart: Platform.OS === 'ios' ? normalize(15) : normalize(5),
      resizeMode: 'contain',
    }}
  />
);

export default BackIcon;
