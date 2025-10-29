import React from 'react';
import {Text, Pressable, Image, View} from 'react-native';
import ReloadIcon from 'assets/images/reload-white.png';
import PropTypes from 'prop-types';
import styles from './styles';

const Reload = props => {
  const {text, onPress} = props;

  return (
    <View style={styles.content}>
      <Text style={styles.text}>{text}</Text>
      <Pressable style={styles.reloadContainer} onPress={onPress}>
        <Image source={ReloadIcon} style={styles.reloadIcon} />
        <Text style={styles.textBtn}>Reintentar</Text>
      </Pressable>
    </View>
  );
};

Reload.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default Reload;
