import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, View, Image, Text} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

const MenuItem = props => {
  const {t} = useTranslation();

  return (
    <Pressable
      testID={props.item.name}
      onPress={() => props.onPress(props.item)}>
      <View
        style={[
          styles.menuItem,
          props.index === 0 ? styles.menuPadding0 : styles.menuPadding1,
        ]}>
        <Image source={props.item.icon} style={styles.menuIcon} />
        <Text style={styles.menuName}>{t(props.item.name)}</Text>
      </View>
    </Pressable>
  );
};

MenuItem.propTypes = {
  item: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default MenuItem;
