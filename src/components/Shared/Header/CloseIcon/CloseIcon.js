import React from 'react';
import PropTypes from 'prop-types';

import {Image, Platform, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import normalize from 'react-native-normalize';

import Icon from 'assets/images/close.webp';

const CloseIcon = props => {
  const navigation = useNavigation();

  const handleAction = () => {
    if (props && props.reset) {
      navigation.reset({
        index: 0,
        routes: [{name: props.page}],
      });
    } else if (props && props.page) {
      navigation.navigate(props.page);
    } else {
      navigation.goBack();
    }
  };

  return (
    <Pressable
      testID="btn"
      onPress={handleAction}
      style={{padding: normalize(4)}}>
      <Image
        testID="closeImg"
        source={Icon}
        style={{
          width: normalize(20),
          height: normalize(20),
          marginStart: Platform.OS === 'ios' ? 16 : 10,
          resizeMode: 'contain',
        }}
      />
    </Pressable>
  );
};

CloseIcon.propTypes = {
  page: PropTypes.string,
};

export default CloseIcon;
