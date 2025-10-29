import React from 'react';

import {Image, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import normalize from 'react-native-normalize';

import NotificationImage from 'assets/images/notifications.webp';

const NotificationIcon = () => {
  const navigation = useNavigation();

  const handleAction = () => {
    navigation.navigate('Notifications');
  };

  return (
    <Pressable
      testID="btn"
      style={{padding: 2}}
      onPress={() => handleAction()}
      activeOpacity={0.5}>
      <Image
        testID="notificationImg"
        source={NotificationImage}
        style={{
          width: normalize(22),
          height: normalize(22),
          marginStart: 10,
          resizeMode: 'contain',
        }}
      />
    </Pressable>
  );
};

export default NotificationIcon;
