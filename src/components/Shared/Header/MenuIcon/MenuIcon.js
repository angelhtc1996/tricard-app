import React from 'react';

import {Image, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import normalize from 'react-native-normalize';

import MenuImage from 'assets/images/menu.webp';

const MenuIcon = () => {
  const navigation = useNavigation();

  return (
    <Pressable
      testID="menuBtn"
      style={{padding: normalize(4)}}
      onPress={() => navigation.navigate('Menu')}>
      <Image
        testID="menuImg"
        source={MenuImage}
        style={{
          width: normalize(22),
          height: normalize(22),
          marginEnd: 10,
          resizeMode: 'contain',
        }}
      />
    </Pressable>
  );
};

export default MenuIcon;
